<template>
    <div class="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
        <h1 class="text-3xl font-bold text-white mb-12 text-center">
            Tell us who you are to customize your Projectmu workspace
        </h1>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl w-full">
            <!-- Student Card -->
            <div class="bg-white rounded-xl p-8 flex flex-col items-center text-center">
                <div class="w-16 h-16 mb-4 flex items-center justify-center">
                    <!-- Icon Placeholder: Academic Cap -->
                    <UIcon name="i-heroicons-academic-cap" class="w-12 h-12 text-gray-700" />
                </div>
                <h3 class="text-xl font-bold text-gray-900">I'm a student</h3>
                <p class="text-sm text-gray-500 mb-6">For education purposes only</p>

                <ul class="text-left space-y-3 mb-8 w-full flex-1">
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700">Schedule your classes</span>
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700"
                            >Prepare for exams with structured study plans</span
                        >
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700"
                            >Set reminders for assignments and tests</span
                        >
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700">Track your daily progress</span>
                    </li>
                </ul>

                <button
                    type="button"
                    class="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold transition-colors"
                    @click="selectRole('student')"
                >
                    Choose
                </button>
            </div>

            <!-- Personal Card -->
            <div class="bg-white rounded-xl p-8 flex flex-col items-center text-center">
                <div class="w-16 h-16 mb-4 flex items-center justify-center">
                    <!-- Icon Placeholder: User -->
                    <UIcon name="i-heroicons-user" class="w-12 h-12 text-gray-700" />
                </div>
                <h3 class="text-xl font-bold text-gray-900">
                    I will use Projectmu for organizing personal tasks
                </h3>
                <p class="text-sm text-gray-500 mb-6">Non-commercial use only</p>

                <ul class="text-left space-y-3 mb-8 w-full flex-1">
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700">Organize your personal tasks</span>
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700"
                            >Plan personal events, like birthdays or vacations</span
                        >
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700"
                            >Set repeats for recurring activities</span
                        >
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700">Organize personal projects</span>
                    </li>
                </ul>

                <button
                    type="button"
                    class="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold transition-colors"
                    @click="selectRole('personal')"
                >
                    Choose
                </button>
            </div>

            <!-- Business Card -->
            <div class="bg-white rounded-xl p-8 flex flex-col items-center text-center">
                <div class="w-16 h-16 mb-4 flex items-center justify-center">
                    <!-- Icon Placeholder: Briefcase -->
                    <UIcon name="i-heroicons-briefcase" class="w-12 h-12 text-gray-700" />
                </div>
                <h3 class="text-xl font-bold text-gray-900">
                    I represent a business or organization
                </h3>
                <p class="text-sm text-gray-500 mb-6">Free plan available</p>

                <ul class="text-left space-y-3 mb-8 w-full flex-1">
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700"
                            >Invite colleagues to the teams and projects</span
                        >
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700"
                            >Assign tasks to your teammates, set deadlines and track the
                            progress</span
                        >
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700"
                            >Switch between views: Calendar planner, Kanban board, Task list</span
                        >
                    </li>
                    <li class="flex items-start">
                        <UIcon
                            name="i-heroicons-check"
                            class="w-5 h-5 text-blue-500 mr-2 flex-shrink-0"
                        />
                        <span class="text-sm text-gray-700">Discuss tasks in a real-time chat</span>
                    </li>
                </ul>

                <button
                    type="button"
                    class="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold transition-colors"
                    @click="selectRole('business')"
                >
                    Choose
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: false // Full screen custom layout
});

const selectRole = async (role: string) => {
    console.log('Selected role:', role);

    if (role === 'business') {
        await navigateTo('/wizard/step1');
        return;
    }

    // Redirect to dashboard for other roles
    await navigateTo('/dashboard');
};
</script>
