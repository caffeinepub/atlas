import Map "mo:core/Map";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import List "mo:core/List";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";
import Migration "migration";

(with migration = Migration.run)
actor {
  // ===== Types Inference =====
  type Notification = {
    id : Nat;
    notificationType : {
      #like;
      #comment;
      #post;
      #follow;
    };
    fromUser : Principal;
    targetPost : ?Nat;
    read : Bool;
    createdAt : Time.Time;
  };

  type NotificationView = {
    id : Nat;
    notificationType : {
      #like;
      #comment;
      #post;
      #follow;
    };
    fromUser : Principal;
    targetPost : ?Nat;
    read : Bool;
    createdAt : Time.Time;
  };

  module Notification {
    public func toView(notification : Notification) : NotificationView {
      {
        id = notification.id;
        notificationType = notification.notificationType;
        fromUser = notification.fromUser;
        targetPost = notification.targetPost;
        read = notification.read;
        createdAt = notification.createdAt;
      };
    };

    public func compareByTime(notification1 : Notification, notification2 : Notification) : Order.Order {
      Int.compare(notification2.createdAt, notification1.createdAt);
    };
  };

  type UserProfile = {
    id : Principal;
    username : Text;
    displayName : Text;
    bio : Text;
    avatar : ?Storage.ExternalBlob;
    followers : List.List<Principal>;
    following : List.List<Principal>;
    postCount : Nat;
    createdAt : Time.Time;
  };

  type UserProfileView = {
    id : Principal;
    username : Text;
    displayName : Text;
    bio : Text;
    avatar : ?Storage.ExternalBlob;
    followers : [Principal];
    following : [Principal];
    postCount : Nat;
    createdAt : Time.Time;
  };

  module UserProfile {
    public func toView(profile : UserProfile) : UserProfileView {
      {
        id = profile.id;
        username = profile.username;
        displayName = profile.displayName;
        bio = profile.bio;
        avatar = profile.avatar;
        followers = profile.followers.toArray();
        following = profile.following.toArray();
        postCount = profile.postCount;
        createdAt = profile.createdAt;
      };
    };

    public func compareByTime(userProfile1 : UserProfile, userProfile2 : UserProfile) : Order.Order {
      Int.compare(userProfile2.createdAt, userProfile1.createdAt);
    };
  };

  type Post = {
    id : Nat;
    content : Text;
    image : ?Storage.ExternalBlob;
    author : Principal;
    likes : List.List<Principal>;
    category : PostCategory;
    createdAt : Time.Time;
  };

  type PostView = {
    id : Nat;
    content : Text;
    image : ?Storage.ExternalBlob;
    author : Principal;
    likes : [Principal];
    category : PostCategory;
    createdAt : Time.Time;
  };

  module Post {
    public func toView(post : Post) : PostView {
      {
        id = post.id;
        content = post.content;
        image = post.image;
        author = post.author;
        likes = post.likes.toArray();
        createdAt = post.createdAt;
        category = post.category;
      };
    };

    public func compareByTime(post1 : Post, post2 : Post) : Order.Order {
      Int.compare(post2.createdAt, post1.createdAt);
    };
  };

  type Comment = {
    id : Nat;
    content : Text;
    author : Principal;
    post : Nat;
    createdAt : Time.Time;
  };

  type CommentView = {
    id : Nat;
    content : Text;
    author : Principal;
    post : Nat;
    createdAt : Time.Time;
  };

  module Comment {
    public func toView(comment : Comment) : CommentView {
      {
        id = comment.id;
        content = comment.content;
        author = comment.author;
        post = comment.post;
        createdAt = comment.createdAt;
      };
    };

    public func compareByTime(comment1 : Comment, comment2 : Comment) : Order.Order {
      Int.compare(comment2.createdAt, comment1.createdAt);
    };
  };

  type Message = {
    id : Nat;
    content : Text;
    sender : Principal;
    recipient : Principal;
    createdAt : Time.Time;
  };

  type Conversation = {
    id : Nat;
    participants : (Principal, Principal);
    messages : List.List<Message>;
  };

  type ConversationView = {
    id : Nat;
    participants : (Principal, Principal);
    messages : [Message];
  };

  module Conversation {
    public func toView(conv : Conversation) : ConversationView {
      {
        id = conv.id;
        participants = conv.participants;
        messages = conv.messages.toArray();
      };
    };
  };

  type CreateUserInput = {
    username : Text;
    displayName : Text;
    bio : Text;
    avatar : ?Storage.ExternalBlob;
  };

  type CreatePostInput = {
    content : Text;
    image : ?Storage.ExternalBlob;
    category : PostCategory;
  };

  type AddCommentInput = {
    content : Text;
    post : Nat;
  };

  type PostCategory = {
    #general;
    #news;
    #marketing;
    #business;
    #government;
    #video;
  };

  // ===== State =====
  var nextPostId = 0;
  var nextCommentId = 0;
  var nextNotificationId = 0;
  var nextMessageId = 0;
  var nextConversationId = 0;

  // ===== Data Store =====
  let userProfiles = Map.empty<Principal, UserProfile>();
  let posts = Map.empty<Nat, Post>();
  let comments = Map.empty<Nat, Comment>();
  let conversations = Map.empty<Nat, Conversation>();
  let notifications = Map.empty<Principal, List.List<Notification>>();

  // ===== Mixin Integration =====
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // ===== User Management =====
  public shared ({ caller }) func createUser(input : CreateUserInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create profiles");
    };
    let userProfile = {
      id = caller;
      username = input.username;
      displayName = input.displayName;
      bio = input.bio;
      avatar = input.avatar;
      followers = List.empty<Principal>();
      following = List.empty<Principal>();
      postCount = 0;
      createdAt = Time.now();
    };
    userProfiles.add(caller, userProfile);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfileView {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    switch (userProfiles.get(caller)) {
      case (?profile) { ?UserProfile.toView(profile) };
      case (null) { null };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : CreateUserInput) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    switch (userProfiles.get(caller)) {
      case (?existingProfile) {
        let updatedProfile = {
          existingProfile with
          username = profile.username;
          displayName = profile.displayName;
          bio = profile.bio;
          avatar = profile.avatar;
        };
        userProfiles.add(caller, updatedProfile);
      };
      case (null) {
        let newProfile = {
          id = caller;
          username = profile.username;
          displayName = profile.displayName;
          bio = profile.bio;
          avatar = profile.avatar;
          followers = List.empty<Principal>();
          following = List.empty<Principal>();
          postCount = 0;
          createdAt = Time.now();
        };
        userProfiles.add(caller, newProfile);
      };
    };
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfileView {
    // Public access - anyone can view user profiles
    switch (userProfiles.get(user)) {
      case (?profile) { ?UserProfile.toView(profile) };
      case (null) { null };
    };
  };

  public query ({ caller }) func getUser(user : Principal) : async UserProfileView {
    // Public access - anyone can view user profiles
    switch (userProfiles.get(user)) {
      case (?userProfile) { UserProfile.toView(userProfile) };
      case (null) { Runtime.trap("User does not exist") };
    };
  };

  public query ({ caller }) func searchUsers(usernamePrefix : Text) : async [UserProfileView] {
    // Public access - anyone can search users
    let matching = userProfiles.values().filter(
      func(profile) {
        profile.username.startsWith(#text(usernamePrefix));
      }
    );
    matching.map(func(p) { UserProfile.toView(p) }).toArray();
  };

  // ===== Social Features =====
  public shared ({ caller }) func follow(targetUser : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can follow other users");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("This user does not exist") };
      case (?currentUser) {
        switch (userProfiles.get(targetUser)) {
          case (null) { Runtime.trap("The user cannot be followed because it does not exist") };
          case (?target) {
            let newFollowers = List.empty<Principal>();
            newFollowers.addAll(target.followers.values());
            newFollowers.add(caller);

            let newFollowing = List.empty<Principal>();
            newFollowing.addAll(currentUser.following.values());
            newFollowing.add(targetUser);

            let updatedCurrentUser = {
              currentUser with following = newFollowing
            };
            let updatedTargetUser = {
              target with followers = newFollowers
            };

            userProfiles.add(targetUser, updatedTargetUser);
            userProfiles.add(caller, updatedCurrentUser);
          };
        };
      };
    };
  };

  public shared ({ caller }) func unfollow(targetUser : Principal) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can unfollow other users");
    };
    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("This user does not exist") };
      case (?currentUser) {
        switch (userProfiles.get(targetUser)) {
          case (null) { Runtime.trap("The user cannot be unfollowed because it does not exist") };
          case (?target) {
            let updatedFollowers = target.followers.values().toArray();
            let filteredFollowers = updatedFollowers.filter(func(follower) { follower != caller });
            let updatedFollowersList = List.fromArray(filteredFollowers);

            let updatedFollowing = currentUser.following.values().toArray();
            let filteredFollowing = updatedFollowing.filter(func(following) { following != targetUser });
            let updatedFollowingList = List.fromArray(filteredFollowing);

            let updatedTargetUser = {
              target with followers = updatedFollowersList
            };
            let updatedCurrentUser = {
              currentUser with following = updatedFollowingList
            };

            userProfiles.add(targetUser, updatedTargetUser);
            userProfiles.add(caller, updatedCurrentUser);
          };
        };
      };
    };
  };

  public query ({ caller }) func isFollowing(currentUser : Principal, targetUser : Principal) : async Bool {
    // Public access - anyone can check follow status
    switch (userProfiles.get(currentUser)) {
      case (null) { false };
      case (?user) { user.following.contains(targetUser) };
    };
  };

  public query ({ caller }) func getFollowers(user : Principal) : async [Principal] {
    // Public access - anyone can view followers
    switch (userProfiles.get(user)) {
      case (null) { [] };
      case (?userProfile) { userProfile.followers.toArray() };
    };
  };

  public query ({ caller }) func getFollowing(user : Principal) : async [Principal] {
    // Public access - anyone can view following
    switch (userProfiles.get(user)) {
      case (null) { [] };
      case (?userProfile) { userProfile.following.toArray() };
    };
  };

  // ===== Post Management =====
  public shared ({ caller }) func createPost(input : CreatePostInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create posts");
    };
    let postId = nextPostId;

    let post = {
      id = postId;
      content = input.content;
      image = input.image;
      author = caller;
      likes = List.empty<Principal>();
      createdAt = Time.now();
      category = input.category;
    };
    posts.add(postId, post);

    switch (userProfiles.get(caller)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?user) {
        let updatedUser = { user with postCount = user.postCount + 1 };
        userProfiles.add(caller, updatedUser);
      };
    };

    nextPostId += 1;
    postId;
  };

  public query ({ caller }) func getPost(postId : Nat) : async PostView {
    // Public access - anyone can view posts
    switch (posts.get(postId)) {
      case (null) { Runtime.trap("Post does not exist") };
      case (?post) { Post.toView(post) };
    };
  };

  public query ({ caller }) func getPostsByUser(user : Principal) : async [PostView] {
    // Public access - anyone can view posts
    let userPosts = posts.values().toArray().filter(
      func(post) {
        post.author == user;
      }
    );
    userPosts.sort(Post.compareByTime).map(func(p) { Post.toView(p) });
  };

  public query ({ caller }) func getFeed() : async [PostView] {
    // Public access - anyone can view feed
    posts.values().toArray().sort(Post.compareByTime).map(func(p) { Post.toView(p) });
  };

  public query ({ caller }) func getPostsByCategory(category : PostCategory) : async [PostView] {
    // Public access - anyone can view posts by category
    let categoryPosts = posts.values().toArray().filter(
      func(post) {
        post.category == category;
      }
    );
    categoryPosts.sort(Post.compareByTime).map(func(p) { Post.toView(p) });
  };

  // ===== Post Interactions =====
  public shared ({ caller }) func likePost(postId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can like posts");
    };
    switch (posts.get(postId)) {
      case (null) { Runtime.trap("Post does not exist") };
      case (?post) {
        let updatedLikes = List.empty<Principal>();
        updatedLikes.addAll(post.likes.values());
        updatedLikes.add(caller);

        let updatedPost = { post with likes = updatedLikes };
        posts.add(postId, updatedPost);
      };
    };
  };

  public shared ({ caller }) func unlikePost(postId : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can unlike posts");
    };
    switch (posts.get(postId)) {
      case (null) { Runtime.trap("Post does not exist") };
      case (?post) {
        let updatedLikes = post.likes.values().toArray().filter(func(user) { user != caller });
        let updatedPost = { post with likes = List.fromArray(updatedLikes) };
        posts.add(postId, updatedPost);
      };
    };
  };

  public query ({ caller }) func hasLiked(postId : Nat, user : Principal) : async Bool {
    // Public access - anyone can check like status
    switch (posts.get(postId)) {
      case (null) { false };
      case (?post) { post.likes.contains(user) };
    };
  };

  // ===== Comments Management =====
  public shared ({ caller }) func addComment(input : AddCommentInput) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add comments");
    };
    let commentId = nextCommentId;

    let comment = {
      id = commentId;
      content = input.content;
      author = caller;
      post = input.post;
      createdAt = Time.now();
    };

    comments.add(commentId, comment);
    nextCommentId += 1;
    commentId;
  };

  public query ({ caller }) func getComments(postId : Nat) : async [CommentView] {
    // Public access - anyone can view comments
    comments.values().filter(
      func(comment) {
        comment.post == postId;
      }
    ).map(func(c) { Comment.toView(c) }).toArray();
  };

  // ===== Notifications =====
  func createNotification(toUser : Principal, notificationType : { #like; #comment; #post; #follow }, fromUser : Principal, targetPost : ?Nat) {
    let notification = {
      id = nextNotificationId;
      notificationType;
      fromUser;
      targetPost;
      read = false;
      createdAt = Time.now();
    };

    let userNotifications = switch (notifications.get(toUser)) {
      case (null) { List.empty<Notification>() };
      case (?existing) { existing };
    };

    userNotifications.add(notification);
    notifications.add(toUser, userNotifications);
    nextNotificationId += 1;
  };

  public query ({ caller }) func getNotifications() : async [NotificationView] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access notifications");
    };
    switch (notifications.get(caller)) {
      case (null) { [] };
      case (?userNotifications) { userNotifications.toArray().sort(Notification.compareByTime).map(func(n) { Notification.toView(n) }) };
    };
  };

  public shared ({ caller }) func markNotificationAsRead(notificationId : Nat) : async Bool {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark notifications as read");
    };
    switch (notifications.get(caller)) {
      case (null) { false };
      case (?userNotifications) {
        let updatedNotifications = List.empty<Notification>();
        var found = false;
        for (notification in userNotifications.values()) {
          if (notification.id == notificationId) {
            updatedNotifications.add({ notification with read = true });
            found := true;
          } else {
            updatedNotifications.add(notification);
          };
        };
        if (found) {
          notifications.add(caller, updatedNotifications);
        };
        found;
      };
    };
  };

  // ===== Messaging =====
  public shared ({ caller }) func sendMessage(recipient : Principal, content : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };
    let messageId = nextMessageId;

    let message = {
      id = messageId;
      content;
      sender = caller;
      recipient;
      createdAt = Time.now();
    };

    // Find existing conversation or create new
    var conversationId : Nat = 0;
    var conversationFound = false;
    for ((id, conv) in conversations.entries()) {
      let (p1, p2) = conv.participants;
      if ((p1 == caller and p2 == recipient) or (p1 == recipient and p2 == caller)) {
        conversationFound := true;
        conversationId := id;
        let updatedMessages = List.empty<Message>();
        updatedMessages.addAll(conv.messages.values());
        updatedMessages.add(message);

        let updatedConversation = { conv with messages = updatedMessages };
        conversations.add(id, updatedConversation);
      };
    };

    if (not conversationFound) {
      conversationId := nextConversationId;
      let messages = List.empty<Message>();
      messages.add(message);

      let conversation = {
        id = conversationId;
        participants = (caller, recipient);
        messages;
      };
      conversations.add(conversationId, conversation);
      nextConversationId += 1;
    };

    nextMessageId += 1;
    messageId;
  };

  public query ({ caller }) func getConversations() : async [ConversationView] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view conversations");
    };
    let filteredConversations = conversations.values().filter(
      func(conv) {
        let (p1, p2) = conv.participants;
        p1 == caller or p2 == caller;
      }
    );
    filteredConversations.map(Conversation.toView).toArray();
  };

  public query ({ caller }) func getMessages(conversationId : Nat) : async [Message] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view messages");
    };
    switch (conversations.get(conversationId)) {
      case (null) { Runtime.trap("Conversation does not exist") };
      case (?conversation) {
        let (p1, p2) = conversation.participants;
        if (caller != p1 and caller != p2) {
          Runtime.trap("Unauthorized: Can only view messages in your own conversations");
        };
        conversation.messages.toArray();
      };
    };
  };
};
