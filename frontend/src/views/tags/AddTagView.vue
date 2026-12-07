<script setup lang="ts">
import router from "@/router";
import { useToast } from "vue-toastification";
import { useForm, useField } from "vee-validate";
import * as yup from "yup";
import axiosInstance from "@/axios";

const toast = useToast();

const schema = yup.object({
  name: yup.string().required("Name is required").max(85, "Max 85 characters"),
});

const { handleSubmit, errors } = useForm({ validationSchema: schema });
const { value: name } = useField<string>("name");

const onSubmit = handleSubmit(async (values) => {
  try {
    const newTag = {
      name: values.name,
    };

    await axiosInstance.post("/tags", newTag);
    toast.success("Tag created successfully.");
    router.push("/tags");
  } catch (error) {
    toast.error("Could not create the tag.");
    console.error("Error creating tag:", error);
  }
});
</script>

<template>
  <section class="bg-green-50 min-h-screen py-12">
    <div class="container m-auto max-w-2xl px-4">
      <div class="bg-white px-6 py-8 shadow-md rounded-md border m-4 md:m-0">
        <form @submit.prevent="onSubmit">
          <h2 class="text-3xl text-center font-semibold mb-6 text-gray-800">
            Create New Tag
          </h2>

          <div class="mb-4">
            <label class="block font-bold mb-1 text-gray-700">Name</label>
            <input
              v-model="name"
              type="text"
              placeholder="Enter tag name..."
              class="border rounded w-full py-2 px-3 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
            <span class="text-sm text-red-500 block mt-1">{{ errors.name }}</span>
          </div>

          <div>
            <button
              type="submit"
              class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded-full w-full transition-colors duration-200"
            >
              Create Tag
            </button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>