import { createRouter, createWebHistory, RouteRecordRaw } from "vue-router";
import NotFoundView from "@/views/navigation/NotFoundView.vue";
import MenuView from "@/views/navigation/MenuView.vue";
import AddNoteView from "@/views/notes/AddNoteView.vue";
import EditNoteView from "@/views/notes/EditNoteView.vue";
import NotesView from "@/views/notes/NotesView.vue";
import NoteView from "@/views/notes/NoteView.vue";
import AddTagView from "@/views/tags/AddTagView.vue";
import EditTagView from "@/views/tags/EditTagView.vue";
import TagsView from "@/views/tags/TagsView.vue";
import TagView from "@/views/tags/TagView.vue";
const routes: RouteRecordRaw[] = [
   {
      path: '/',
      name: 'menu',
      component: MenuView
   },
   {
      path: '/notes/add',
      name: 'add-note',
      component: AddNoteView
   },
   {
      path: '/notes/:id',
      name: 'note',
      component: NoteView
   },
   {
      path: '/notes/edit/:id',
      name: 'edit-note',
      component: EditNoteView
   },
   {
      path: '/notes',
      name: 'notes',
      component: NotesView
   },
   {
      path: '/tags/add',
      name: 'add-tag',
      component: AddTagView
   },
   {
      path: '/tags/:id',
      name: 'tag',
      component: TagView
   },
   {
      path: '/tags/edit/:id',
      name: 'edit-tag',
      component: EditTagView
   },
   {
      path: '/tags',
      name: 'tags',
      component: TagsView
   },
   {
      path: '/:catchAll(.*)',
      name: 'no-encontrado',
      component: NotFoundView
   }
];
const router = createRouter({
   history: createWebHistory(import.meta.env.BASE_URL),
   routes
});
export default router;