<template>
    <div>
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-2xl font-bold text-gray-900">Projects</h1>
            <button
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
                <UIcon name="i-heroicons-plus" class="w-5 h-5 mr-2" />
                New Project
            </button>
        </div>

        <!-- Stats / Limits -->
        <div
            class="mb-6 bg-blue-50 border border-blue-100 rounded-lg p-4 flex items-center justify-between"
        >
            <div class="flex items-center">
                <UIcon name="i-heroicons-information-circle" class="w-5 h-5 text-blue-600 mr-2" />
                <span class="text-blue-800 text-sm"
                    >You are on the <strong>Free Plan</strong>. You have used 3 of 3 available
                    projects.</span
                >
            </div>
            <NuxtLink to="/upgrade" class="text-sm font-medium text-blue-600 hover:text-blue-800"
                >Upgrade for unlimited</NuxtLink
            >
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
                v-for="project in projects"
                :key="project.id"
                class="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-5 flex flex-col"
            >
                <div class="flex justify-between items-start mb-4">
                    <div
                        class="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                        :class="project.color"
                    >
                        {{ project.name.charAt(0) }}
                    </div>
                    <UDropdown
                        :items="[
                            [
                                { label: 'Edit', icon: 'i-heroicons-pencil-square' },
                                { label: 'Delete', icon: 'i-heroicons-trash', color: 'red' }
                            ]
                        ]"
                    >
                        <UButton
                            color="gray"
                            variant="ghost"
                            icon="i-heroicons-ellipsis-horizontal"
                        />
                    </UDropdown>
                </div>

                <h3 class="text-lg font-semibold text-gray-900 mb-1">{{ project.name }}</h3>
                <p class="text-sm text-gray-500 mb-4">{{ project.description }}</p>

                <div class="mt-auto">
                    <div class="flex justify-between text-sm text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{{ project.progress }}%</span>
                    </div>
                    <UProgress :value="project.progress" color="blue" size="sm" class="mb-4" />

                    <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div class="flex -space-x-2">
                            <UAvatar
                                v-for="member in project.members"
                                :key="member.id"
                                :alt="member.name"
                                size="2xs"
                                class="ring-2 ring-white"
                            />
                        </div>
                        <span
                            class="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-full border border-gray-100"
                        >
                            {{ project.status }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    title: 'Projects'
});

const projects = [
    {
        id: 1,
        name: 'Website Redesign',
        description: 'Revamp the corporate website with new branding.',
        progress: 75,
        status: 'In Progress',
        color: 'bg-blue-500',
        members: [
            { id: 1, name: 'Alice' },
            { id: 2, name: 'Bob' }
        ]
    },
    {
        id: 2,
        name: 'Mobile App',
        description: 'Native iOS and Android application development.',
        progress: 30,
        status: 'In Progress',
        color: 'bg-purple-500',
        members: [
            { id: 3, name: 'Charlie' },
            { id: 1, name: 'Alice' },
            { id: 4, name: 'David' }
        ]
    },
    {
        id: 3,
        name: 'Marketing Campaign',
        description: 'Q3 Product launch marketing materials.',
        progress: 100,
        status: 'Completed',
        color: 'bg-orange-500',
        members: [
            { id: 2, name: 'Bob' },
            { id: 5, name: 'Eve' }
        ]
    }
];
</script>
