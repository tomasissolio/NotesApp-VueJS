<script setup lang="ts">
const props = defineProps({
  tags: {
    type: Array as () => any[],
    required: true
  },
  selectedTagIds: {
    type: Array as () => number[],
    required: true
  }
});

const emit = defineEmits<{
  (e: 'update:selectedTagIds', value: number[]): void;
}>();

const toggleTag = (tagId: number, checked: boolean) => {
  const updated = checked
    ? [...props.selectedTagIds, tagId]
    : props.selectedTagIds.filter((id) => id !== tagId);

  emit('update:selectedTagIds', updated);
};
</script>

<template>
  <div class="overflow-x-auto bg-white rounded-xl shadow-md border border-gray-100">
    <table class="table-auto w-full text-left">
      <thead class="bg-green-500 text-white text-sm uppercase tracking-wider">
        <tr>
          <th class="px-6 py-3.5">Name</th>
          <th class="px-6 py-3.5 text-center">Assigned</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="tag in tags"
          :key="tag.id"
          class="text-gray-700 border-t border-gray-200"
        >
          <td class="px-6 py-3 font-semibold text-gray-900">{{ tag.name }}</td>
          <td class="px-6 py-3 text-center">
            <input
              type="checkbox"
              class="h-4 w-4 text-green-500 focus:ring-green-400 border-gray-300 rounded"
              :checked="selectedTagIds.includes(tag.id)"
              @change="(event) => toggleTag(tag.id, (event.target as HTMLInputElement).checked)"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>