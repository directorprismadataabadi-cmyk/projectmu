<template>
    <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <!-- Backdrop with blur -->
        <div
            class="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
            @click="handleSkip"
        ></div>

        <!-- Modal Content -->
        <div
            class="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl overflow-hidden transform transition-all animate-pop-in"
        >
            <div class="p-8 sm:p-12 flex flex-col items-center text-center">
                <h2 class="text-2xl font-bold text-gray-900 mb-8 max-w-2xl">
                    Watch this short demo video to the end and receive a 14-day extended free trial
                    (instead of regular 7 days)
                </h2>

                <!-- Video Player Placeholder -->
                <div
                    class="w-full aspect-video bg-gray-100 rounded-lg mb-8 relative group cursor-pointer overflow-hidden border border-gray-200 shadow-inner"
                >
                    <!-- Simulated Video Thumbnail -->
                    <div
                        class="absolute inset-0 flex items-center justify-center bg-cover bg-center"
                        style="
                            background-image: url('https://placehold.co/800x450/1e293b/ffffff?text=Dashboard+Demo');
                        "
                    >
                        <div
                            class="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"
                        >
                            <div
                                class="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg"
                            >
                                <UIcon
                                    name="i-heroicons-play-20-solid"
                                    class="w-8 h-8 text-blue-600 ml-1"
                                />
                            </div>
                        </div>
                    </div>

                    <!-- Video Interface Overlay Mockup -->
                    <div
                        class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent text-white flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <span class="text-sm font-medium">Projectmu Demo.mp4</span>
                        <span class="text-xs bg-black/50 px-2 py-1 rounded">2:45</span>
                    </div>
                </div>

                <!-- Actions -->
                <button
                    class="px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-bold text-lg transition-colors shadow-lg transform active:scale-95 mb-4 w-full sm:w-auto min-w-[300px]"
                    @click="claimExtendedTrial"
                >
                    Get My 14-day Extended Free Trial
                </button>

                <button
                    class="text-gray-400 hover:text-gray-600 text-sm font-medium transition-colors"
                    @click="handleSkip"
                >
                    or skip this step and continue with a regular 7-day free trial
                </button>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
const props = defineProps({
    modelValue: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['update:modelValue', 'close']);

const isOpen = computed({
    get: () => props.modelValue,
    set: (value) => emit('update:modelValue', value)
});

const handleSkip = () => {
    isOpen.value = false;
    emit('close');
};

const claimExtendedTrial = () => {
    // In a real app, this would call an API to update the subscription
    console.log('Claiming 14-day trial');
    handleSkip();
};
</script>

<style scoped>
.animate-pop-in {
    animation: popIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes popIn {
    from {
        opacity: 0;
        transform: scale(0.95) translateY(10px);
    }
    to {
        opacity: 1;
        transform: scale(1) translateY(0);
    }
}
</style>
