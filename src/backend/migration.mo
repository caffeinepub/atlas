import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Storage "blob-storage/Storage";

module {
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
    createdAt : Int;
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
    createdAt : Int;
  };

  type Post = {
    id : Nat;
    content : Text;
    image : ?Storage.ExternalBlob;
    author : Principal;
    likes : List.List<Principal>;
    category : PostCategory;
    createdAt : Int;
  };

  type Comment = {
    id : Nat;
    content : Text;
    author : Principal;
    post : Nat;
    createdAt : Int;
  };

  type Message = {
    id : Nat;
    content : Text;
    sender : Principal;
    recipient : Principal;
    createdAt : Int;
  };

  type Conversation = {
    id : Nat;
    participants : (Principal, Principal);
    messages : List.List<Message>;
  };

  type PostCategory = {
    #general;
    #news;
    #marketing;
    #business;
    #government;
    #video;
  };

  type OldActor = {
    var nextPostId : Nat;
    var nextCommentId : Nat;
    var nextNotificationId : Nat;
    var nextMessageId : Nat;
    var nextConversationId : Nat;
    userProfiles : Map.Map<Principal, UserProfile>;
    posts : Map.Map<Nat, Post>;
    comments : Map.Map<Nat, Comment>;
    conversations : Map.Map<Nat, Conversation>;
    notifications : Map.Map<Principal, List.List<Notification>>;
  };

  public func run(old : OldActor) : OldActor {
    old;
  };
};
