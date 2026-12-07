<script setup lang="ts">
import { ref, onMounted } from "vue";
import router from "@/router";
import { useToast } from "vue-toastification";
import { useForm, useField } from "vee-validate";
import * as yup from "yup";
import axiosInstance from "@/axios";
import TagsCheckboxTable from "@/components/TagsCheckboxTable.vue";

const toast = useToast();

const schema = yup.object({
  title: yup.string().required("Title is required").max(100, "Max 100 characters"),
  body: yup.string().optional().max(600, "Max 600 characters"),
});

const { handleSubmit, errors } = useForm({ validationSchema: schema });
const { value: title } = useField<string>("title");
const { value: body } = useField<string>("body");

const allTags = ref<any[]>([]);
const selectedTagIds = ref<number[]>([]);

onMounted(async () => {
  try {
    const response = await axiosInstance.get("/tags");
    allTags.value = Array.isArray(response.data) ? response.data : response.data.tags || [];
  } catch (error) {
    console.error("Error fetching tags:", error);
    toast.error("Could not load the available tags.");
  }
});

const onSubmit = handleSubmit(async (values) => {
  try {
    const newNote = {
      title: values.title,
      body: values.body || null,
      tagIds: selectedTagIds.value,
    };

    await axiosInstance.post("/notes", newNote);
    toast.success("Note created successfully.");
    router.push("/notes");
  } catch (error) {
    toast.error("Could not create the note.");
    console.error("Error creating note:", error);
  }
});
</script>

<template>
  <section class="bg-green-50 min-h-screen py-12">
    <div class="container m-auto max-w-5xl px-4">
      <div class="bg-white px-6 py-8 shadow-md rounded-md border m-4 md:m-0">
        <h2 class="text-3xl text-center font-semibold mb-6 text-gray-800">
          Create New Note
        </h2>

        <form @submit.prevent="onSubmit">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div class="mb-4">
                <label class="block font-bold mb-1 text-gray-700">Title</label>
                <input
                  v-model="title"
                  type="text"
                  placeholder="Enter note title..."
                  class="border rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                />
                <span class="text-sm text-red-500 block mt-1">{{ errors.title }}</span>
              </div>

              <div class="mb-4">
                <label for="body" class="block font-bold mb-1 text-gray-700">Body</label>
                <textarea
                  id="body"
                  v-model="body"
                  name="body"
                  class="border rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-400"
                  rows="6"
                  placeholder="Write your note content here..."
                ></textarea>
                <span class="text-sm text-red-500 block mt-1">{{ errors.body }}</span>
              </div>
            </div>

            <div>
              <label class="block font-bold mb-1 text-gray-700">Tags</label>
              <TagsCheckboxTable
                :tags="allTags"
                :selected-tag-ids="selectedTagIds"
                @update:selected-tag-ids="selectedTagIds = $event"
              />
            </div>
          </div>

          <div class="mt-6">
            <button
              type="submit"
              class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full transition-colors duration-200"
            >
              Create Note
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>