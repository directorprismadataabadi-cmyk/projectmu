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
                Step 5/6
            </div>

            <div class="p-8 sm:p-12 text-center">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">
                    Invite your team members to the organization
                </h2>

                <div class="max-w-md mx-auto mb-8 space-y-4">
                    <div v-for="(email, index) in emails" :key="index" class="relative">
                        <input
                            v-model="emails[index]"
                            type="email"
                            placeholder="User’s email"
                            class="block w-full px-4 py-3 bg-gray-50 border border-transparent rounded-lg focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-colors text-center pr-10"
                        />
                        <div
                            v-if="isValidEmail(emails[index])"
                            class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none"
                        >
                            <UIcon name="i-heroicons-check" class="w-5 h-5 text-green-500" />
                        </div>
                    </div>

                    <button
                        class="flex items-center justify-center w-full text-gray-500 hover:text-blue-600 font-medium py-2 transition-colors"
                        @click="addEmailField"
                    >
                        <UIcon name="i-heroicons-plus" class="w-4 h-4 mr-2" />
                        Invite another member
                    </button>
                </div>

                <div class="max-w-xs mx-auto space-y-4">
                    <button
                        :disabled="!hasValidEmails"
                        :class="[
                            'w-full py-3 rounded-full font-semibold transition-colors shadow-lg transform active:scale-95',
                            hasValidEmails
                                ? 'bg-blue-500 hover:bg-blue-600 text-white'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                        ]"
                        @click="handleContinue"
                    >
                        Continue
                    </button>

                    <button
                        class="block w-full text-sm text-gray-400 hover:text-gray-600 font-medium"
                        @click="skipStep"
                    >
                        Skip this step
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
const emails = ref(['', '', '']); // Start with 3 empty fields

const hasValidEmails = computed(() => {
    return emails.value.some((email) => isValidEmail(email));
});

const isValidEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

const goBack = () => {
    router.back();
};

const addEmailField = () => {
    emails.value.push('');
};

const handleContinue = async () => {
    const validEmails = emails.value.filter((e) => e.trim());
    console.log('Inviting emails:', validEmails);

    // Proceed to next step
    await navigateTo('/wizard/step6');
};

const skipStep = async () => {
    console.log('Skipping invitations');
    await navigateTo('/wizard/step6');
};
</script>
