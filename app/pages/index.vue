<script setup lang="ts">
const toast = useToast();

function showToast() {
  toast.add({
    title: "Test button clicked",
    description: "This is a test toast message.",
    color: "success",
  })
}
</script>

<template>
  <div
    class="w-screen h-screen flex flex-col justify-center items-center text-3xl font-bold font-serif underline"
  >
    <div class="flex flex-col">
      <h1>Hello world!</h1>
    </div>
    <UButton @click="showToast">Test</UButton>
  </div>
</template>
