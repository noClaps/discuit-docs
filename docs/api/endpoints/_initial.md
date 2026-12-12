# /_initial

This endpoint returns the initial data needed for you to get started with the rest of the API. While you'll primarily be using it to get the session ID (`SID`) and CSRF token (`csrftoken`) cookies, it can also return some useful data in its response.

## GET

JSON response:

```ts
type Response = {
  // Whether signing up is disabled on this instance.
  signupsDisabled: boolean;

  // An array of reasons to report a post or a comment.
  reportReasons: ReportReason[];

  // If authenticated, the user object of the authenticated user, else null.
  user: User | null;

  // If authenticated, a list of the user's lists.
  lists: List[];

  // If authenticated, the list of communities that the user is subscribed to.
  // Otherwise, the list of default communities is returned.
  communities: Community[];

  // Discuit total user count.
  noUsers: number;

  // The list of communities that the authenticated user is banned from. If not
  // authenticated, this value is null.
  bannedFrom: string[] | null;
  vapidPublicKey: string;

  // If authenticated, the list of users and/or communities that the user has
  // muted.
  mutes: {
    communityMutes: Mute[];
    userMutes: Mute[];
  };

  // The minimum number of points required to be able to submit image posts.
  imagePostSubmitReqPoints: number;

  // The minimum number of points required to be able to submit link posts.
  linkPostSubmitReqPoints: number;
};
```

Types:

- [ReportReason](/api/types#reportreason)
- [User](/api/types#user)
- [List](/api/types#list)
- [Community](/api/types#community)
- [Mute](/api/types#mute)

### Errors

You may get this error if the session references a user that has been deleted:

```json
{
  "status": 404,
  "code": "user_not_found",
  "message": "User not found."
}
```
