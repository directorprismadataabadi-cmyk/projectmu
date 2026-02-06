<template>
    <div class="flex h-screen bg-gray-50 text-gray-900 font-sans">
        <AppSidebar />

        <main class="flex-1 flex flex-col min-w-0 overflow-hidden bg-gray-50">
            <!-- Main Content Area -->
            <div class="flex-1 overflow-hidden relative">
                <slot />
            </div>
        </main>
    </div>
</template>

<script setup lang="ts"></script>
