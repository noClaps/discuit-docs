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
      {
        text: "Documentation",
        link: "/getting-started",
      },
      {
        text: "Discuit",
        link: "https://discuit.org",
      },
    ],
    sidebar: [
      {
        text: "Getting started",
        link: "/getting-started",
      },
      {
        text: "Self-hosting",
        link: "/self-hosting",
      },
      {
        text: "API",
        base: "/api",
        items: [
          { text: "Getting started", link: "/getting-started" },
          { text: "Types", link: "/types" },
          { text: "Errors", link: "/errors" },
          {
            text: "Endpoints",
            base: "/api/endpoints",
            collapsed: true,
            items: [
              { text: "/_initial", link: "/_initial" },
              { text: "/_login", link: "/_login" },
              { text: "/_signup", link: "/_signup" },
              { text: "/_user", link: "/_user" },
              { text: "/_settings", link: "/_settings" },
              {
                text: "/users",
                base: "/api/endpoints/users",
                items: [
                  {
                    text: "/{username}",
                    link: "/",
                    base: "/api/endpoints/users/username/",
                    items: [
                      { text: "/feed", link: "/feed" },
                      { text: "/pro_pic", link: "/pro_pic" },
                      {
                        text: "/badges",
                        link: "/",
                        base: "/api/endpoints/users/username/badges/",
                        items: [{ text: "/{badgeId}", link: "/badgeId" }],
                      },
                      {
                        text: "/lists",
                        link: "/",
                        base: "/api/endpoints/users/username/lists/",
                        items: [],
                      },
                    ],
                  },
                ],
              },
              {
                text: "/hidden_posts",
                link: "/",
                base: "/api/endpoints/hidden_posts/",
                items: [{ text: "/{postId}", link: "/postId" }],
              },
              {
                text: "/lists",
                base: "/api/endpoints/lists/",
                items: [{ text: "/_saved_to", link: "/_saved_to" }],
              },
              { text: "/push_subscriptions", link: "/pushSubscriptions" },
              {
                text: "Communities",
                base: "/api/endpoints/communities",
                collapsed: true,
                items: [
                  { text: "/_joinCommunity", link: "/joinCommunity" },
                  { text: "/communities", link: "/communities" },
                  {
                    text: "/communities/{communityId}",
                    link: "/communities-communityId",
                  },
                  {
                    text: "Mods",
                    base: "/api/endpoints/communities/mods",
                    collapsed: true,
                    items: [
                      { text: "/communities/.../mods", link: "/mods" },
                      {
                        text: "/communities/.../mods/{mod}",
                        link: "/mods-mod",
                      },
                    ],
                  },
                  {
                    text: "Rules",
                    base: "/api/endpoints/communities/rules",
                    collapsed: true,
                    items: [
                      { text: "/communities/.../rules", link: "/rules" },
                      {
                        text: "/communities/.../rules/{ruleId}",
                        link: "/rules-ruleId",
                      },
                    ],
                  },
                ],
              },
              {
                text: "Notifications",
                base: "/api/endpoints/notifications",
                collapsed: true,
                items: [
                  { text: "/notifications", link: "/notifications" },
                  {
                    text: "/notifications/{notificationId}",
                    link: "/notifications-notificationId",
                  },
                ],
              },
              {
                text: "Posts",
                base: "/api/endpoints/posts",
                collapsed: true,
                items: [
                  { text: "/_postVote", link: "/postVote" },
                  { text: "/posts", link: "/posts" },
                  { text: "/posts/{postId}", link: "/posts-postId" },
                  {
                    text: "Comments",
                    base: "/api/endpoints/posts/comments",
                    collapsed: true,
                    items: [
                      { text: "/_commentVote", link: "/commentVote" },
                      { text: "/posts/{postId}/comments", link: "/comments" },
                      {
                        text: "/posts/.../.../{commentId}",
                        link: "/comments-commentId",
                      },
                    ],
                  },
                ],
              },
              {
                text: "Users",
                base: "/api/endpoints/users",
                collapsed: true,
                items: [
                  {
                    text: "Lists",
                    base: "/api/endpoints/users/lists",
                    collapsed: true,
                    items: [
                      {
                        text: "/users/.../lists/{listname}",
                        link: "/lists-listname",
                      },
                      {
                        text: "/users/.../{listname}/items",
                        link: "/lists-listname-items",
                      },
                      {
                        text: "/lists/{listId}/items/{itemId}",
                        link: "/lists-listId-items-itemId",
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

    outline: {
      level: [2, 4],
    },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/discuitnet/docs",
        ariaLabel: "Documentation site source code",
      },
    ],

    editLink: {
      pattern: "https://github.com/discuitnet/docs/edit/main/docs/:path",
    },
    externalLinkIcon: true,
    search: {
      provider: "local",
    },
  },
  lastUpdated: true,
  sitemap: {
    hostname: "https://docs.discuit.org",
  },
});
