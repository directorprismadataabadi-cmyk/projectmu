<template>
    <div>
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-2xl font-bold text-gray-900">Team Members</h1>
            <button
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center"
            >
                <UIcon name="i-heroicons-user-plus" class="w-5 h-5 mr-2" />
                Invite Member
            </button>
        </div>

        <div class="bg-white shadow-sm ring-1 ring-gray-900/5 sm:rounded-xl overflow-hidden">
            <table class="min-w-full divide-y divide-gray-300">
                <thead class="bg-gray-50">
                    <tr>
                        <th
                            scope="col"
                            class="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6"
                        >
                            Name
                        </th>
                        <th
                            scope="col"
                            class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                            Role
                        </th>
                        <th
                            scope="col"
                            class="px-3 py-3.5 text-left text-sm font-semibold text-gray-900"
                        >
                            Status
                        </th>
                        <th scope="col" class="relative py-3.5 pl-3 pr-4 sm:pr-6">
                            <span class="sr-only">Edit</span>
                        </th>
                    </tr>
                </thead>
                <tbody class="divide-y divide-gray-200 bg-white">
                    <tr v-for="person in people" :key="person.email">
                        <td class="whitespace-nowrap py-4 pl-4 pr-3 text-sm sm:pl-6">
                            <div class="flex items-center">
                                <div class="h-10 w-10 flex-shrink-0">
                                    <UAvatar :alt="person.name" size="sm" />
                                </div>
                                <div class="ml-4">
                                    <div class="font-medium text-gray-900">{{ person.name }}</div>
                                    <div class="text-gray-500">{{ person.email }}</div>
                                </div>
                            </div>
                        </td>
                        <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            <span
                                class="inline-flex items-center rounded-md bg-gray-50 px-2 py-1 text-xs font-medium text-gray-600 ring-1 ring-inset ring-gray-500/10"
                                >{{ person.role }}</span
                            >
                        </td>
                        <td class="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                            <span
                                v-if="person.status === 'Active'"
                                class="inline-flex items-center rounded-md bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20"
                                >Active</span
                            >
                            <span
                                v-else
                                class="inline-flex items-center rounded-md bg-yellow-50 px-2 py-1 text-xs font-medium text-yellow-800 ring-1 ring-inset ring-yellow-600/20"
                                >Pending</span
                            >
                        </td>
                        <td
                            class="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6"
                        >
                            <a href="#" class="text-blue-600 hover:text-blue-900"
                                >Edit<span class="sr-only">, {{ person.name }}</span></a
                            >
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    title: 'Team'
});

const people = [
    {
        name: 'Lindsay Walton',
        email: 'lindsay.walton@example.com',
        role: 'Admin',
        status: 'Active'
    },
    {
        name: 'Courtney Henry',
        email: 'courtney.henry@example.com',
        role: 'Member',
        status: 'Active'
    },
    {
        name: 'Tom Cook',
        email: 'tom.cook@example.com',
        role: 'Member',
        status: 'Pending'
    },
    {
        name: 'Whitney Francis',
        email: 'whitney.francis@example.com',
        role: 'Member',
        status: 'Active'
    },
    {
        name: 'Leonard Krasner',
        email: 'leonard.krasner@example.com',
        role: 'Viewer',
        status: 'Active'
    }
];
</script>
