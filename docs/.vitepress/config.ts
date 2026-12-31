import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Discuit Documentation",
  description: "The documentation for Discuit",
  lang: "en-US",
  cleanUrls: true,
  head: [["link", { rel: "icon", href: "/favicon.png" }]],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    logo: "/favicon.png",
    siteTitle: "Discuit Docs",
    nav: [
      { text: "Documentation", link: "/getting-started" },
      { text: "Discuit", link: "https://discuit.org" },
    ],
    sidebar: [
      { text: "Getting started", link: "/getting-started" },
      { text: "Self-hosting", link: "/self-hosting" },
      {
        text: "API",
        items: [
          { text: "Getting started", link: "/api/getting-started" },
          { text: "Types", link: "/api/types" },
          { text: "Errors", link: "/api/errors" },
          {
            text: "Endpoints",
            base: "/api/endpoints/",
            collapsed: true,
            items: [
              { text: "/_initial", link: "/_initial" },
              { text: "/_login", link: "/_login" },
              { text: "/_signup", link: "/_signup" },
              { text: "/_user", link: "/_user" },
              { text: "/_settings", link: "/_settings" },
              { text: "/push_subscriptions", link: "/push_subscriptions" },
              { text: "/community_requests", link: "/community_requests" },
              {
                text: "/users",
                collapsed: true,
                items: [
                  {
                    text: "/{username}",
                    link: "/users/{username}/",
                    collapsed: true,
                    items: [
                      { text: "/feed", link: "/users/{username}/feed" },
                      { text: "/pro_pic", link: "/users/{username}/pro_pic" },
                      {
                        text: "/badges",
                        link: "/users/{username}/badges/",
                        collapsed: true,
                        items: [{ text: "/{badgeId}", link: "/users/{username}/badges/{badgeId}" }],
                      },
                      {
                        text: "/lists",
                        link: "/users/{username}/lists/",
                        collapsed: true,
                        items: [
                          {
                            text: "/{listname}",
                            link: "/users/{username}/lists/{listname}/",
                            collapsed: true,
                            items: [],
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                text: "/hidden_posts",
                link: "/hidden_posts/",
                collapsed: true,
                items: [{ text: "/{postId}", link: "/hidden_posts/{postId}" }],
              },
              {
                text: "/mutes",
                link: "/mutes/",
                collapsed: true,
                items: [
                  { text: "/{muteId}", link: "/mutes/{muteId}" },
                  {
                    text: "/users",
                    collapsed: true,
                    items: [{ text: "/{mutedUserId}", link: "/mutes/users/{mutedUserId}" }],
                  },
                  {
                    text: "/communities",
                    collapsed: true,
                    items: [
                      {
                        text: "/{mutedCommunityId}",
                        link: "/mutes/communities/{mutedCommunityId}",
                      },
                    ],
                  },
                ],
              },
              {
                text: "/lists",
                collapsed: true,
                items: [
                  { text: "/_saved_to", link: "/lists/_saved_to" },
                  {
                    text: "/{listId}",
                    link: "/lists/{listId}/",
                    collapsed: true,
                    items: [
                      {
                        text: "/items",
                        link: "/lists/{listId}/items/",
                        collapsed: true,
                        items: [{ text: "/{itemId}", link: "/lists/{listId}/items/{itemId}" }],
                      },
                    ],
                  },
                ],
              },
              {
                text: "Communities",
                collapsed: true,
                items: [
                  {
                    text: "/_joinCommunity",
                    link: "/api/endpoints/communities/joinCommunity",
                  },
                  {
                    text: "/communities",
                    link: "/api/endpoints/communities/communities",
                  },
                  {
                    text: "/communities/{communityId}",
                    link: "/api/endpoints/communities/communities-communityId",
                  },
                  {
                    text: "Mods",
                    collapsed: true,
                    items: [
                      {
                        text: "/communities/.../mods",
                        link: "/api/endpoints/communities/mods/mods",
                      },
                      {
                        text: "/communities/.../mods/{mod}",
                        link: "/api/endpoints/communities/mods/mods-mod",
                      },
                    ],
                  },
                  {
                    text: "Rules",
                    collapsed: true,
                    items: [
                      {
                        text: "/communities/.../rules",
                        link: "/api/endpoints/communities/rules/rules",
                      },
                      {
                        text: "/communities/.../rules/{ruleId}",
                        link: "/api/endpoints/communities/rules/rules-ruleId",
                      },
                    ],
                  },
                ],
              },
              {
                text: "Notifications",
                collapsed: true,
                items: [
                  {
                    text: "/notifications",
                    link: "/api/endpoints/notifications/notifications",
                  },
                  {
                    text: "/notifications/{notificationId}",
                    link: "/api/endpoints/notifications/notifications-notificationId",
                  },
                ],
              },
              {
                text: "Posts",
                collapsed: true,
                items: [
                  { text: "/_postVote", link: "/api/endpoints/posts/postVote" },
                  { text: "/posts", link: "/api/endpoints/posts/posts" },
                  {
                    text: "/posts/{postId}",
                    link: "/api/endpoints/posts/posts-postId",
                  },
                  {
                    text: "Comments",
                    collapsed: true,
                    items: [
                      {
                        text: "/_commentVote",
                        link: "/api/endpoints/posts/comments/commentVote",
                      },
                      {
                        text: "/posts/{postId}/comments",
                        link: "/api/endpoints/posts/comments/comments",
                      },
                      {
                        text: "/posts/.../.../{commentId}",
                        link: "/api/endpoints/posts/comments/comments-commentId",
                      },
                    ],
                  },
                ],
              },
              {
                text: "Users",
                collapsed: true,
                items: [
                  {
                    text: "Lists",
                    collapsed: true,
                    items: [
                      {
                        text: "/users/.../{listname}/items",
                        link: "/api/endpoints/users/lists/lists-listname-items",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],

    outline: { level: [2, 4] },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/discuitnet/docs",
        ariaLabel: "Documentation site source code",
      },
    ],

    editLink: { pattern: "https://github.com/discuitnet/docs/edit/main/docs/:path" },
    externalLinkIcon: true,
    search: { provider: "local" },
  },
  lastUpdated: true,
  sitemap: { hostname: "https://docs.discuit.org" },
});
