import { createRouter, createWebHistory } from "vue-router";
import EventListView from "@/views/EventListView.vue";
import EventDetailsView from "@/views/EventDetailsView.vue";
import AdminView from "@/views/AdminView.vue";
import NotFoundView from "@/views/NotFoundView.vue";

export const routes = [
  {
    path: "/",
    name: "events",
    component: EventListView,
    meta: {
      title: "Список подій"
    }
  },
  {
    path: "/events/:id",
    name: "event-details",
    component: EventDetailsView,
    props: true,
    meta: {
      title: "Деталі події"
    }
  },
  {
    path: "/admin",
    name: "admin",
    component: AdminView,
    meta: {
      title: "Адміністрування"
    }
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: NotFoundView,
    meta: {
      title: "Сторінку не знайдено"
    }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.afterEach((to) => {
  document.title = `${to.meta.title || "EventFlow"} | EventFlow`;
});

export default router;
