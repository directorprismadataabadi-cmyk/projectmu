<template>
    <div class="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 relative">
        <!-- Back Button -->
        <button
            class="absolute top-8 left-8 flex items-center text-gray-400 hover:text-white transition-colors"
            @click="goBack"
        >
            <UIcon name="i-heroicons-chevron-left" class="w-5 h-5 mr-1" />
            Back
        </button>

        <div class="bg-white rounded-xl shadow-xl w-full max-w-5xl overflow-hidden relative">
            <!-- Step Badge -->
            <div
                class="absolute top-4 right-4 bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-1 rounded"
            >
                Step 6/6
            </div>

            <div class="p-8 sm:p-12 text-center">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">What is your preferred view?</h2>

                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
                    <!-- Table View -->
                    <button
                        class="group p-4 border rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left flex flex-col h-full"
                        @click="selectView('Table view')"
                    >
                        <div class="flex justify-between items-center mb-4">
                            <UIcon
                                name="i-heroicons-information-circle"
                                class="w-5 h-5 text-gray-300 group-hover:text-blue-400"
                            />
                            <span class="font-semibold text-gray-900 group-hover:text-blue-700"
                                >Table view</span
                            >
                            <div class="w-5"></div>
                        </div>
                        <!-- Visual Mockup -->
                        <div
                            class="bg-gray-50 rounded-lg p-3 space-y-2 group-hover:bg-white transition-colors"
                        >
                            <div class="h-3 bg-gray-200 rounded w-3/4"></div>
                            <div class="h-2 bg-gray-200 rounded w-1/2"></div>
                            <div class="flex space-x-2">
                                <div class="h-2 bg-gray-200 rounded w-full"></div>
                                <div class="h-2 bg-blue-200 rounded w-4 flex-shrink-0"></div>
                                <div class="h-2 bg-gray-200 rounded w-8 flex-shrink-0"></div>
                            </div>
                            <div class="flex space-x-2">
                                <div class="h-2 bg-gray-200 rounded w-full"></div>
                                <div class="h-2 bg-blue-200 rounded w-4 flex-shrink-0"></div>
                                <div class="h-2 bg-gray-200 rounded w-8 flex-shrink-0"></div>
                            </div>
                            <div class="flex space-x-2">
                                <div class="h-2 bg-gray-200 rounded w-full"></div>
                                <div class="h-2 bg-blue-200 rounded w-4 flex-shrink-0"></div>
                                <div class="h-2 bg-gray-200 rounded w-8 flex-shrink-0"></div>
                            </div>
                        </div>
                    </button>

                    <!-- Kanban Board -->
                    <button
                        class="group p-4 border rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left flex flex-col h-full"
                        @click="selectView('Kanban board')"
                    >
                        <div class="flex justify-between items-center mb-4">
                            <UIcon
                                name="i-heroicons-information-circle"
                                class="w-5 h-5 text-gray-300 group-hover:text-blue-400"
                            />
                            <span class="font-semibold text-gray-900 group-hover:text-blue-700"
                                >Kanban board</span
                            >
                            <div class="w-5"></div>
                        </div>
                        <!-- Visual Mockup -->
                        <div
                            class="grid grid-cols-3 gap-2 bg-gray-50 rounded-lg p-3 h-full group-hover:bg-white transition-colors"
                        >
                            <div class="space-y-2">
                                <div class="h-2 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                                <div class="h-10 bg-blue-100 rounded border border-blue-200"></div>
                                <div class="h-10 bg-blue-100 rounded border border-blue-200"></div>
                                <div class="h-10 bg-teal-100 rounded border border-teal-200"></div>
                            </div>
                            <div class="space-y-2">
                                <div class="h-2 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                                <div class="h-8 bg-blue-100 rounded border border-blue-200"></div>
                            </div>
                            <div class="space-y-2">
                                <div class="h-2 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
                                <div class="h-8 bg-gray-200 rounded"></div>
                                <div class="h-8 bg-gray-200 rounded"></div>
                            </div>
                        </div>
                    </button>

                    <!-- Calendar -->
                    <button
                        class="group p-4 border rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all text-left flex flex-col h-full col-span-1 md:col-span-2 lg:col-span-1"
                        @click="selectView('Calendar')"
                    >
                        <div class="flex justify-between items-center mb-4">
                            <UIcon
                                name="i-heroicons-information-circle"
                                class="w-5 h-5 text-gray-300 group-hover:text-blue-400"
                            />
                            <span class="font-semibold text-gray-900 group-hover:text-blue-700"
                                >Calendar</span
                            >
                            <div class="w-5"></div>
                        </div>
                        <!-- Visual Mockup -->
                        <div
                            class="grid grid-cols-4 gap-1 bg-gray-50 rounded-lg p-3 h-full group-hover:bg-white transition-colors"
                        >
                            <!-- Week Header -->
                            <div class="h-1 bg-gray-200 rounded col-span-4 mb-2"></div>

                            <!-- Days -->
                            <div class="h-8 border border-gray-100 rounded bg-white"></div>
                            <div class="h-8 border border-gray-100 rounded bg-white relative">
                                <div
                                    class="absolute top-1 left-1 right-1 h-1 bg-blue-400 rounded-full"
                                ></div>
                            </div>
                            <div class="h-8 border border-gray-100 rounded bg-white"></div>
                            <div class="h-8 border border-gray-100 rounded bg-white"></div>

                            <div class="h-8 border border-gray-100 rounded bg-white"></div>
                            <div
                                class="h-8 border border-gray-100 rounded bg-blue-100 border-blue-200"
                            ></div>
                            <div
                                class="h-8 border border-gray-100 rounded bg-teal-100 border-teal-200"
                            ></div>
                            <div
                                class="h-8 border border-gray-100 rounded bg-blue-200 border-blue-300"
                            ></div>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: false
});

const router = useRouter();

const goBack = () => {
    router.back();
};

const selectView = async (view: string) => {
    console.log('Selected View:', view);
    // Final step complete - Redirect to dashboard with onboarding param
    await navigateTo('/dashboard?onboarding=complete');
};
</script>
