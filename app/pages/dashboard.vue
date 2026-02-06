<template>
    <div>
        <div class="flex flex-col h-full bg-white">
            <DashboardHeader />

            <div class="flex-1 flex overflow-hidden">
                <ToolsSidebar />
                <KanbanBoard />
            </div>
        </div>

        <OnboardingDemoModal v-model="showDemoModal" />
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import DashboardHeader from '~/components/dashboard/DashboardHeader.vue';
import ToolsSidebar from '~/components/dashboard/ToolsSidebar.vue';
import KanbanBoard from '~/components/dashboard/KanbanBoard.vue';
import OnboardingDemoModal from '~/components/onboarding/DemoModal.vue';

definePageMeta({
    title: 'Dashboard'
});

const route = useRoute();
const showDemoModal = ref(false);

onMounted(() => {
    if (route.query.onboarding === 'complete') {
        showDemoModal.value = true;
        // Clean up URL without refreshing
        const newQuery = { ...route.query };
        delete newQuery.onboarding;
        useRouter().replace({ query: newQuery });
    }
});
</script>
