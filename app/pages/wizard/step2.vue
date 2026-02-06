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

        <div class="bg-white rounded-xl shadow-xl w-full max-w-4xl overflow-hidden relative">
            <!-- Step Badge -->
            <div
                class="absolute top-4 right-4 bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-1 rounded"
            >
                Step 2/6
            </div>

            <div class="p-8 sm:p-12 text-center">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">
                    What best describes your business?
                </h2>

                <div class="flex flex-wrap justify-center gap-3">
                    <button
                        v-for="type in businessTypes"
                        :key="type"
                        class="px-6 py-3 rounded-lg bg-gray-50 text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 hover:ring-1 hover:ring-blue-200 transition-all duration-200"
                        @click="selectType(type)"
                    >
                        {{ type }}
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

const businessTypes = [
    'Marketing agency',
    'Software development',
    'Manufacturing',
    'Website development',
    'Creative / Design agency',
    'Real estate',
    'Photo / Video production',
    'Logistics',
    'Construction',
    'Law firm',
    'Education',
    'Freelancer',
    'Other'
];

const goBack = () => {
    router.back();
};

const selectType = async (type: string) => {
    console.log('Selected business type:', type);
    // Proceed to next step
    await navigateTo('/wizard/step3');
};
</script>
