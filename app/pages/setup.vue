<template>
    <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900 mb-8">
            Set up your account
        </h2>

        <form class="space-y-6" @submit.prevent="handleSetup">
            <!-- Time zone -->
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Time zone</label>
                <div class="relative">
                    <select
                        v-model="form.timezone"
                        class="block w-full pl-3 pr-10 py-3 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md border appearance-none bg-white"
                    >
                        <option value="Bangkok">(GMT+07:00) Bangkok</option>
                        <option value="UTC">(GMT+00:00) UTC</option>
                        <option value="New_York">(GMT-05:00) Eastern Time</option>
                    </select>
                    <div
                        class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700"
                    >
                        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M19 9l-7 7-7-7"
                            ></path>
                        </svg>
                    </div>
                </div>
            </div>

            <!-- Time format -->
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Time format</label>
                <div class="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        :class="[
                            'py-3 px-4 border rounded-lg text-sm font-medium focus:outline-none transition-colors',
                            form.timeFormat === '12'
                                ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        ]"
                        @click="form.timeFormat = '12'"
                    >
                        12 hours: 9.00 PM
                    </button>
                    <button
                        type="button"
                        :class="[
                            'py-3 px-4 border rounded-lg text-sm font-medium focus:outline-none transition-colors',
                            form.timeFormat === '24'
                                ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        ]"
                        @click="form.timeFormat = '24'"
                    >
                        24 hours: 21:00
                    </button>
                </div>
            </div>

            <!-- Date format -->
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date format</label>
                <div class="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        :class="[
                            'py-3 px-4 border rounded-lg text-sm font-medium focus:outline-none transition-colors',
                            form.dateFormat === 'DD MMM YYYY'
                                ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        ]"
                        @click="form.dateFormat = 'DD MMM YYYY'"
                    >
                        31 Dec 2026
                    </button>
                    <button
                        type="button"
                        :class="[
                            'py-3 px-4 border rounded-lg text-sm font-medium focus:outline-none transition-colors',
                            form.dateFormat === 'MMM DD, YYYY'
                                ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        ]"
                        @click="form.dateFormat = 'MMM DD, YYYY'"
                    >
                        Dec 31, 2026
                    </button>
                </div>
            </div>

            <!-- Week format -->
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Week format</label>
                <div class="grid grid-cols-2 gap-4">
                    <button
                        type="button"
                        :class="[
                            'py-3 px-4 border rounded-lg text-sm font-medium focus:outline-none transition-colors',
                            form.weekStart === 'Monday'
                                ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        ]"
                        @click="form.weekStart = 'Monday'"
                    >
                        Monday
                    </button>
                    <button
                        type="button"
                        :class="[
                            'py-3 px-4 border rounded-lg text-sm font-medium focus:outline-none transition-colors',
                            form.weekStart === 'Sunday'
                                ? 'border-blue-500 bg-blue-50 text-blue-700 ring-1 ring-blue-500'
                                : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                        ]"
                        @click="form.weekStart = 'Sunday'"
                    >
                        Sunday
                    </button>
                </div>
            </div>

            <div class="pt-4">
                <button
                    type="submit"
                    class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-md"
                >
                    Continue
                </button>
            </div>
        </form>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: 'auth'
});

const router = useRouter();

const form = reactive({
    timezone: 'Bangkok',
    timeFormat: '24',
    dateFormat: 'DD MMM YYYY',
    weekStart: 'Monday'
});

const handleSetup = () => {
    // Mock setup logic
    console.log('Setup configuration:', form);
    // Redirect to role selection after setup
    router.push('/role-selection');
};
</script>
