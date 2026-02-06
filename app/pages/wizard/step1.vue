<template>
    <div class="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4">
        <div class="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden relative">
            <!-- Step Badge -->
            <div
                class="absolute top-4 right-4 bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-1 rounded"
            >
                Step 1/6
            </div>

            <div class="p-8 sm:p-12 text-center">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">
                    Great! Let’s setup your organization’s workspace
                </h2>

                <form class="max-w-md mx-auto" @submit.prevent="handleContinue">
                    <div class="mb-8">
                        <input
                            v-model="orgName"
                            type="text"
                            placeholder="Organization Name"
                            class="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors text-center text-lg placeholder-gray-400"
                            required
                            autofocus
                        />
                    </div>

                    <button
                        type="submit"
                        class="w-full py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold transition-colors shadow-md transform active:scale-95"
                    >
                        Continue
                    </button>
                </form>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: false
});

const orgName = ref('');

const handleContinue = async () => {
    if (!orgName.value.trim()) return;

    console.log('Organization Name:', orgName.value);
    // Proceed to next step
    await navigateTo('/wizard/step2');
};
</script>
