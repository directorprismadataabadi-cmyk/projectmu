<template>
    <div class="flex-1 overflow-x-auto overflow-y-hidden bg-white p-6">
        <div class="flex h-full space-x-6 min-w-max">
            <!-- Column: New Task -->
            <div class="w-80 flex flex-col h-full">
                <div class="flex items-center justify-between mb-4">
                    <div class="flex items-center space-x-2">
                        <div class="w-2 h-2 rounded-full bg-blue-400"></div>
                        <h3 class="font-semibold text-gray-900">New task</h3>
                        <span
                            class="bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-0.5 rounded-full"
                            >10</span
                        >
                    </div>
                    <button class="text-gray-400 hover:text-gray-600">
                        <UIcon name="i-heroicons-plus" class="w-4 h-4" />
                    </button>
                </div>

                <div class="flex-1 overflow-y-auto custom-scrollbar pr-2 space-y-3 pb-4">
                    <!-- Tasks -->
                    <div
                        v-for="(task, index) in onboardingTasks"
                        :key="index"
                        :class="[
                            'p-3 rounded-lg border-l-4 shadow-sm cursor-pointer hover:shadow-md transition-shadow',
                            task.colorClass,
                            task.bgClass
                        ]"
                    >
                        <div class="flex items-start">
                            <div :class="['p-1.5 rounded mr-3', task.iconBgClass]">
                                <UIcon
                                    :name="task.icon"
                                    :class="['w-4 h-4', task.iconColorClass]"
                                />
                            </div>
                            <div>
                                <p class="text-sm font-medium text-gray-800 leading-tight mb-1">
                                    {{ task.title }}
                                </p>
                                <span class="text-xs text-gray-500 font-medium">{{
                                    task.duration
                                }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Column: Scheduled -->
            <div class="w-80 flex flex-col h-full border-l border-dashed border-gray-200 pl-6">
                <div class="flex items-center space-x-2 mb-4">
                    <UIcon name="i-heroicons-calendar" class="w-4 h-4 text-blue-500" />
                    <h3 class="font-semibold text-gray-700">Scheduled</h3>
                    <span
                        class="bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-0.5 rounded-full"
                        >0</span
                    >
                </div>
                <div class="flex-1 bg-gray-50/50 rounded-lg"></div>
            </div>

            <!-- Column: In Progress -->
            <div class="w-80 flex flex-col h-full border-l border-dashed border-gray-200 pl-6">
                <div class="flex items-center space-x-2 mb-4">
                    <UIcon name="i-heroicons-paper-airplane" class="w-4 h-4 text-purple-500" />
                    <h3 class="font-semibold text-gray-700">In Progress</h3>
                    <span
                        class="bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-0.5 rounded-full"
                        >0</span
                    >
                </div>
                <div class="flex-1 bg-gray-50/50 rounded-lg"></div>
            </div>

            <!-- Column: Completed -->
            <div class="w-80 flex flex-col h-full border-l border-dashed border-gray-200 pl-6">
                <div class="flex items-center space-x-2 mb-4">
                    <UIcon name="i-heroicons-check-circle" class="w-4 h-4 text-green-500" />
                    <h3 class="font-semibold text-gray-700">Completed</h3>
                    <span
                        class="bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-0.5 rounded-full"
                        >0</span
                    >
                </div>
                <div
                    class="flex-1 flex items-center justify-center bg-gray-50/50 rounded-lg text-sm text-gray-400"
                >
                    No completed tasks yet
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const onboardingTasks = [
    {
        title: 'Watch a short demo video',
        duration: '0:15h',
        icon: 'i-heroicons-play-circle',
        colorClass: 'border-green-400',
        bgClass: 'bg-green-50',
        iconBgClass: 'bg-green-100',
        iconColorClass: 'text-green-600'
    },
    {
        title: "Download Projectmu's mobile app on your phone",
        duration: '0:15h',
        icon: 'i-heroicons-device-phone-mobile',
        colorClass: 'border-blue-400',
        bgClass: 'bg-blue-50',
        iconBgClass: 'bg-blue-100',
        iconColorClass: 'text-blue-600'
    },
    {
        title: 'Connect your Google Calendar',
        duration: '0:15h',
        icon: 'i-heroicons-calendar',
        colorClass: 'border-indigo-400',
        bgClass: 'bg-indigo-50',
        iconBgClass: 'bg-indigo-100',
        iconColorClass: 'text-indigo-600'
    },
    {
        title: 'Plan your week',
        duration: '',
        icon: 'i-heroicons-calendar-days',
        colorClass: 'border-emerald-400',
        bgClass: 'bg-emerald-100/50', // Slightly darker background as in screenshot
        iconBgClass: 'bg-emerald-200',
        iconColorClass: 'text-emerald-700'
    },
    {
        title: 'Create recurring tasks and events',
        duration: '',
        icon: 'i-heroicons-arrow-path',
        colorClass: 'border-purple-400',
        bgClass: 'bg-purple-50',
        iconBgClass: 'bg-purple-100',
        iconColorClass: 'text-purple-600'
    },
    {
        title: 'Upload your profile picture',
        duration: '',
        icon: 'i-heroicons-user-circle',
        colorClass: 'border-pink-400',
        bgClass: 'bg-pink-50',
        iconBgClass: 'bg-pink-100',
        iconColorClass: 'text-pink-600'
    },
    {
        title: 'Create projects and add teammates',
        duration: '0:30h',
        icon: 'i-heroicons-briefcase',
        colorClass: 'border-blue-400',
        bgClass: 'bg-blue-50',
        iconBgClass: 'bg-blue-100',
        iconColorClass: 'text-blue-600'
    },
    {
        title: 'Invite team members',
        duration: '',
        icon: 'i-heroicons-user-plus',
        colorClass: 'border-rose-400',
        bgClass: 'bg-rose-50',
        iconBgClass: 'bg-rose-100',
        iconColorClass: 'text-rose-600'
    },
    {
        title: 'Assign tasks to your teammates',
        duration: '',
        icon: 'i-heroicons-check',
        colorClass: 'border-cyan-400',
        bgClass: 'bg-cyan-50',
        iconBgClass: 'bg-cyan-100',
        iconColorClass: 'text-cyan-600'
    }
];
</script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
    width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #94a3b8;
}
</style>
