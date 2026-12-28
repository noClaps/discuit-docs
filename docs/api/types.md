# Types

The types listed in this documentation are in [TypeScript](https://typescriptlang.org) type declaration syntax, which you should translate to your desired language's syntax. `undefined` means that the key may be omitted from the JSON, and `null` means that the key is included in the object but the value may be `null`. A type like `` `A_${int}` `` is string interpolation, meaning the value will be a string that looks like `A_12345678`.

## Base types

```ts
type datetime = string; // RFC 3339 datetime with sub-second precision.
type int = int32; // 32-bit signed integer.
type id = string; // 24-character hex string.

type UserGroup = "normal" | "mods" | "admins";
type ContentType = "post" | "comment";
type PostType = "text" | "image" | "link";
type FeedType = "all" | "subscriptions" | "moderating" | "community" | "user";
type FeedSort = "latest" | "hot" | "activity" | "day" | "week" | "month" | "year" | "all";
type ImageFormat = "jpeg" | "webp" | "png";
type ImageFit = "cover" | "contain";
type ListItemsSort = "addedDsc" | "addedAsc" | "createdDsc" | "createdAsc";
type MuteType = "user" | "community";
type CommunitiesSort = "new" | "old" | "size" | "name_asc" | "name_dsc";
type CommunitiesSet = "all" | "default" | "subscribed";
```

## Comment

```ts
type Comment = {
  id: string; // The ID of the comment.
  postId: string; // The ID of the post the comment belongs to.
  postPublicId: string; // The public ID of the post the comment belongs to.

  communityId: string; // The ID of the community in which this comment was made.
  communityName: string; // The name of the community in which this comment was made.

  userId: string | undefined; // The ID of the user that made the comment.
  username: string; // The username of the user that made the comment.
  userGhostId: string | undefined; // The ID of the Ghost user in case the author deleted their account, otherwise undefined.
  userGroup: "normal" | "admins" | "mods"; // The capacity in which the comment was created.
  userDeleted: boolean; // Indicates whether the author account is deleted

  // The comment ID of the parent comment if it exists, otherwise null if this is a top-level comment.
  parentId: string | null;
  depth: int; // How far deep into a comment chain this comment is. Top-level comments have a depth of 0.
  noReplies: int; // The total number of replies the comment has, including all deeper comments.
  // The number of direct replies the comment has. This does not include replies deeper than 1 more than the comment itself.
  noDirectReplies: int;
  ancestors: string[] | null; // The comment IDs of all ancestor comments starting from the top-most comment.

  body: string; // The body of the comment.
  upvotes: int; // The number of upvotes that the comment has.
  downvotes: int; // The number of downvotes that the comment has.
  createdAt: datetime; // The time at which the comment was created.
  editedAt: datetime | null; // If the comment was edited, the time at which it was last edited, otherwise null.

  contentStripped: boolean | undefined; // If the content of the comment was deleted, otherwise undefined.
  deleted: boolean; // If the comment was deleted.
  // If the comment was deleted, the time at which it was deleted, otherwise null.
  deletedAt: datetime | null;
  // If the comment was deleted, in what capacity it was deleted, otherwise undefined.
  deletedAs: "normal" | "admins" | "mods" | undefined;

  author: User; // The User object of the author of the comment.
  // Whether the author is muted by the authenticated user. If not authenticated, this is undefined.
  isAuthorMuted: boolean | undefined;

  // Indicated whether the authenticated user has voted. If not authenticated, this is null.
  userVoted: boolean | null;
  // Indicates whether the authenticated user's vote is an upvote. If not authenticated, this is null.
  userVotedUp: boolean | null;

  postTitle: string | undefined; // The title of the post the comment belongs to.
  postDeleted: boolean; // Indicates whether the post the comment belongs to is deleted.
  postDeletedAs: "normal" | "admins" | "mods" | undefined; // If the post is deleted, in what capacity, otherwise undefined.
};
```

## Community

```ts
type Community = {
  id: id;
  userId: id; // User who created the community.
  name: string;
  nsfw: boolean;
  about: string | null; // null if community was created without a description.
  noMembers: int;
  proPic: Image | null; // null if community has no icon.
  bannerImage: Image | null; // null if community as no banner image.
  postingRestricted: boolean; // If true, only admins and mods of the community can post.
  createdAt: datetime;
  deletedAt: datetime | null; // null if community isn't deleted.
  isDefault: boolean | undefined; // Omitted unless loaded.
  userJoined: boolean | null; // null if viewer is logged out or endpoint doesn't load it.
  userMod: boolean | null; // null for the same reasons as userJoined.
  isMuted: boolean; // false when endpoint loads without a viewer, even if it's muted.
  mods: User[] | null; // null if the endpoint doesn't load mods.
  rules: CommunityRule[] | null; // null for the same reason as mods.
  ReportsDetails: CommunityReportsDetails | null; // null if viewer isn't admin or mod of the community.
};
```

### CommunityReportsDetails

```ts
type CommunityReportsDetails = {
  noReports: int;
  noPostReports: int;
  noCommentReports: int;
};
```

### CommunityRule

```ts
type CommunityRule = {
  id: int; // The ID of the community rule.
  rule: string; // The title of the rule.
  description: string | null; // The description of the rule. If no description was set, this is null.
  communityId: string; // The ID of the community in which this is a rule.
  zIndex: int; // The index of the rule. A smaller value means that the rule is closer to the top.
  createdBy: string; // The ID of the user that created the rule.
  createdAt: datetime; // The time at which the rule was created.
};
```

## Image

```ts
type Image = {
  id: string; // The ID of the image.

  format: "jpeg" | "webp" | "png"; // The image format.
  mimetype: string; // The image MIME Type, eg. "image/jpeg".

  width: int; // The image width.
  height: int; // The image height.
  size: int; // The size of the image in bytes.

  averageColor: "rgb([r: int], [g: int], [b: int])"; // The average color of the image.

  url: string; // A link to the image. The path is not prefixed with /api.
  copies: ImageCopy[]; // A list of copies of the image in different sizes.
};

type ImageCopy = {
  name: string | undefined; // The name of the image copy, used to identify it.

  width: int; // The width of the image copy.
  height: int; // The height of the image copy.
  boxWidth: int; // The width of the box that the image fits into.
  boxHeight: int; // The height of the box that the image fits into.
  objectFit: "cover" | "contain"; // How the image should fit into a box. Corresponds to the CSS `object-fit` property.

  format: "jpeg" | "webp" | "png"; // The format of the image copy.
  url: string; // A link to the image copy. The path is not prefixed with /api.
};

type ImageUpload = {
  imageId: string; // The ID of the image.
  caption: string;
};
```

## List

```ts
type List = {
  id: int; // The ID of the list.
  userId: string; // The ID of the list owner.
  username: string; // The username of the list owner.
  name: string; // The name of the list.
  displayName: string; // The display name of the list.
  description: string | null; // A description of the list. If no description is set, this is null.
  public: boolean; // Indicates whether the list is a public or a private list.
  numItems: int; // Number of items in the list.
  sort: "addedDsc" | "addedAsc" | "createdDsc" | "createdAsc"; // The current sorting of the list.
  createdAt: datetime; // The time at which the list was created.
  lastUpdatedAt: datetime; // The last time an item was added to the list (for brand new lists this value is the same as createdAt).
};
```

## ListItem

```ts
type ListItem = {
  id: int; // The ID of the list item.
  listId: int; // The ID of the list in which this is an item.
  targetType: "post" | "comment"; // The type of the list item, post or comment.
  targetId: string; // The ID of the original post or comment.
  createdAt: datetime; // The time at which this list item was created (when the post/comment was added to the list).
  targetItem: Post | Comment; // The original post or comment object.
};
```

## Mutes

```ts
type Mutes = {
  communityMutes: CommunityMute[];
  userMutes: UserMute[];
};
```

### Mute

```ts
type Mute = UserMute | CommunityMute;
```

### UserMute

```ts
type UserMute = {
  id: `u_${int}`;
  type: "user";
  mutedUserId: id;
  createdAt: datetime;
  mutedUser: User | undefined; // Omitted if muted account is deleted.
};
```

### CommunityMute

```ts
type CommunityMute = {
  id: `c_${int}`;
  type: "community";
  mutedCommunityId: id;
  createdAt: datetime;
  mutedCommunity: Community | undefined; // Omitted if the community's record can't be found.
};
```

## Notification

```ts
type Notification = {
  id: int; // The ID of the notification.

  // The type of notification.
  type: "new_comment" | "comment_reply" | "new_votes" | "deleted_post" | "mod_add";

  // The content of the notification. The structure of this object will vary based on the type of notification.
  notif:
    | NewVotesNotif
    | DeletedPostNotif
    | NewCommentNotif
    | CommentReplyNotif
    | NewBadgeNotif
    | ModAddNotif;

  seen: boolean; // Whether the notification was seen by the authenticated user.
  seenAt: datetime | null; // If the notification was seen, the time at which it was seen, otherwise null.
  createdAt: datetime; // The time at which the notification was created.
};

type NewVotesNotif = {
  noVotes: number; // The number of votes the post or comment received.
  targetId: string; // The ID of the post or comment that was voted on.
  targetType: "post" | "comment"; // The type of the target.
  post: Post | Comment; // The target item, either of type `Comment` if `targetType` is "comment" or `Post` otherwise.
  comment: Comment; // Only present if the `targetType` is "comment".
};

type DeletedPostNotif = {
  deletedAs: "mods" | "admins"; // The user group that deleted the post.
  post: Post; // The post that was deleted.
  targetId: string; // The ID of the post that was deleted.
  targetType: "post" | "comment"; // The type of the target.
};

type NewCommentNotif = {
  commentAuthor: string; // The username of the comment author.
  commentId: string; // The ID of the comment.
  firstCreatedAt: datetime; // The time at which the first comment was created.
  noComments: number; // The number of new comments on the post.
  post: Post; // The parent post.
  postId: string; // The ID of the post.
};

type CommentReplyNotif = {
  commentAuthor: string; // The username of the comment author.
  commentId: string; // The ID of the comment.
  firstCreatedAt: datetime; // The time at which the first comment was created.
  noComments: number; // The number of comments on the post.
  parentCommitId: string; // The ID of the parent comment.
  post: Post; // The parent post.
  postId: string; // The ID of the post.
};

type NewBadgeNotif = {
  badgeType: string; // The type of the badge.
  user: User; // The user who received the badge.
};

type ModAddNotif = {
  addedBy: string; // The username of the user who added the mod.
  community: Community; // The community where the user was added as a mod.
  communityName: string; // The name of the community.
};
```

## Post

```ts
type Post = {
  id: string; // The ID of the post
  type: "text" | "image" | "link"; // The type of post
  // The value in https://discuit.org/gaming/post/{publicId}
  publicId: string;

  userId: string; // ID of the author.
  username: string; // Username of the author.
  userGhostId: string | undefined; // The ID of the Ghost user in case the user deleted their account
  // In what capacity the post was created. For "speaking officially" as a mod or an admin.
  userGroup: "normal" | "admins" | "mods";
  userDeleted: boolean; // Indicated whether the author's account is deleted

  isPinned: boolean; // If the post is pinned in the community
  isPinnedSite: boolean; // If the post is pinned site-wide

  communityId: string; // The ID of the community the post is posted in
  communityName: string; // The name of that community
  communityProPic: Image; // The profile picture of that community
  communityBannerImage: Image; // The banner image of that community

  title: string; // Greater than 3 characters
  body: string | null; // Body of the post (only valid for text posts, null otherwise)
  image: Image | null; // The posted image (only valid for image posts, null otherwise); DEPRECATED (use the below field instead)
  images: Images[]; // The images of the post (only valid for image posts, empty otherwise)
  link:
    | {
        url: string; // The URL of the link.
        hostname: string; // The hostname of the link. For a URL of "https://discuit.org", this would be "discuit.org".
        // The image object of the OpenGraph image on the site. If no OpenGraph image was found, this is null.
        image: Image | null;
      }
    | undefined; // If the post is a link post, the link object, otherwise undefined.

  locked: boolean; // If the post was locked
  lockedBy: string | null; // Who locked the post.
  // In what capacity the post was locked, undefined if the post is not locked
  lockedByGroup: "owner" | "admins" | "mods" | undefined;
  lockedAt: datetime | null; // Time at which the post was locked, null if the post is not locked

  upvotes: int; // The number of upvotes the post has
  downvotes: int; // The number of downvotes the post has
  hotness: int; // For ordering posts by 'hot'

  createdAt: datetime; // The time when the post was created
  editedAt: datetime | null; // Last edited time.
  // Either the post created time or, if there are comments on the post, the time the most recent comment was created at.
  lastActivityAt: datetime;

  deleted: boolean; // If the post was deleted
  deletedAt: datetime | null; // Time at which the post was deleted, null if the post has not been deleted
  deletedBy: string | null; // ID of the user who deleted the post.
  deletedAs: "normal" | "admins" | "mods" | undefined;
  // If true, the body of the post and all associated links or images are deleted.
  deletedContent: boolean;
  // In what capacity the content was deleted, undefined if the content has not been deleted.
  deletedContentAs: "normal" | "admins" | "mods" | undefined;

  noComments: int; // Comment count.
  comments: Comment[] | undefined; // Comments of the post.
  commentsNext: string | null; // Pagination cursor for comments.

  // Indicated whether the authenticated user has voted. If not authenticated, the value is null.
  userVoted: boolean | null;
  userVotedUp: boolean | null; // Indicates whether the authenticated user's vote is an upvote.

  // Both of these are false if the user has not been logged in.
  isAuthorMuted: boolean; // If the author of the post has been muted by the logged in user.
  isCommunityMuted: boolean; // If the community that the post is in has been muted by the logged in user.

  community: Community | undefined; // The Community object of the community that the post is in.
  author: User | undefined; // The User object of the author of the post.
};
```

## Report

A report is a user submitted report of a post or a comment.

```ts
type Report = {
  id: int; // The ID of the report.
  communityId: string; // The ID of the community in which the report was made.
  postId: string | null; // If reporting a post, the ID of the post on which the report was made, otherwise null.

  reason: string; // The reason why the report was made.
  description: string | null; // A description of the report. This is null if no description is given.
  reasonId: int; // The ID of the report reason.
  type: "post" | "comment"; // Whether the report is on a post or a comment.
  targetId: string; // The ID of the post or the comment that was reported.

  actionTaken: string | null; // If an action was taken, a description of the action, otherwise null.
  dealtAt: datetime | null; // If the report was dealt with, the time at which it was dealt with, otherwise null.
  dealtBy: string | null; // If the report was dealt with, the ID of the user by which it was dealt, otherwise null.

  createdAt: datetime; // The time that the report was created.
  target: Comment | Post; // The Comment or Post objected that the report is made against.
};
```

### ReportReason

```ts
type ReportReason = {
  id: int;
  title: string;
  description: string | null; // null if the reason has no description.
};
```

## User

```ts
type User = {
  id: id; // All zeros if account is deleted and viewer isn't an admin.
  username: string; // "ghost" if account is deleted and viewer isn't an admin (except GET /api/users/{username}).
  // null if user has no email, or viewer isn't this user or admin.
  // Also null for endpoints where user is loaded without a viewer
  email: string | null;
  emailConfirmedAt: datetime | null; // null if email isn't confirmed.
  aboutMe: string | null; // null if user never saved a bio or user is deleted.
  points: int;
  isAdmin: boolean;
  proPic: Image | null; // null if user has no profile picture.
  badges: Badge[];
  noPosts: int;
  noComments: int;
  lastSeenMonth: string; // e.g. "November 2024".
  createdAt: datetime;
  deleted: boolean;
  // null if account isn't deleted.
  // "0001-01-01T00:00:00Z" if deleted and viewer isn't admin.
  deletedAt: datetime | null;
  upvoteNotificationsOff: boolean;
  replyNotificationsOff: boolean;
  homeFeed: FeedType;
  rememberFeedSort: boolean;
  embedsOff: boolean;
  hideUserProfilePictures: boolean;
  requireAltText: boolean;
  bannedAt: datetime | null; // null if user is not banned.
  isBanned: boolean;
  notificationsNewCount: int;
  // null if user moderates nothing, or if the endpoint doesn't load the list.
  moddingList: Community[] | null;
  // Omitted unless viewer is admin and endpoint passes viewer when loading user.
  lastSeen: datetime | undefined;
  // Omitted for the same reason as lastSeen.
  // null if no IP has been recorded.
  lastSeenIP: string | null | undefined;
  // Omitted for the same reason as lastSeen.
  // null if no IP was recorded at signup.
  createdIP: string | null | undefined;
};
```

### Badge

```ts
type Badge = {
  id: int; // The ID of the badge.
  type: string; // The type of badge.
};
```
