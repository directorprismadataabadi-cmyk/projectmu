<template>
    <div class="max-w-3xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Terms of Service</h1>
        <div class="prose prose-blue text-gray-500">
            <p>Last updated: {{ new Date().toLocaleDateString() }}</p>
            <p>
                Welcome to Projectmu. By using our website and services, you agree to these terms.
            </p>
            <h2>1. Usage</h2>
            <p>You agree to use Projectmu only for lawful purposes.</p>
            <h2>2. Account</h2>
            <p>You are responsible for maintaining the security of your account and password.</p>
            <p class="italic">[This is a placeholder page for the prototype]</p>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: 'landing'
});
</script>
