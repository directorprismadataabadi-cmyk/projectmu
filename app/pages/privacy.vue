<template>
    <div class="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
        <div class="prose prose-blue text-gray-500">
            <p>Last updated: {{ new Date().toLocaleDateString() }}</p>
            <p>
                Your privacy is important to us. This policy explains how we collect and use your
                information.
            </p>
            <h2>Data Collection</h2>
            <p>We collect information you provide directly to us.</p>
            <p class="italic">[This is a placeholder page for the prototype]</p>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: 'landing'
});
</script>
