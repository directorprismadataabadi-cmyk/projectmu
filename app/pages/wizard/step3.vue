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
                Step 3/6
            </div>

            <div class="p-8 sm:p-12 text-center">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">
                    How many people work at your company?
                </h2>

                <div class="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
                    <button
                        v-for="size in companySizes"
                        :key="size"
                        class="px-8 py-3 rounded-lg bg-gray-50 text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 hover:ring-1 hover:ring-blue-200 transition-all duration-200 min-w-[120px]"
                        @click="selectSize(size)"
                    >
                        {{ size }}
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

const companySizes = ['Less than 5', '5 - 10', '10 - 20', '20 - 50', '50 - 100', 'More than 100'];

const goBack = () => {
    router.back();
};

const selectSize = async (size: string) => {
    console.log('Selected company size:', size);
    // Proceed to next step
    await navigateTo('/wizard/step4');
};
</script>
