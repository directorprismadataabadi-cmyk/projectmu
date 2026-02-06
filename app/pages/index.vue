<template>
    <div class="overflow-x-hidden">
        <!-- Hero Section -->
        <section class="relative pt-20 pb-32 lg:pt-32 bg-gradient-to-b from-white to-blue-50/50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div
                    class="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-8 border border-blue-100 animate-fade-in-up"
                >
                    <span class="flex h-2 w-2 rounded-full bg-blue-600 mr-2"></span>
                    New Generation Project Management
                </div>
                <h1
                    class="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 mb-8 leading-tight animate-fade-in-up delay-100"
                >
                    Organize your work <br class="hidden md:block" />
                    <span
                        class="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600"
                        >in one single place</span
                    >
                </h1>
                <p
                    class="mt-4 max-w-2xl mx-auto text-xl text-gray-600 mb-10 animate-fade-in-up delay-200"
                >
                    Plan tasks, manage projects, and schedule events on a single board. The most
                    intuitive tool for teams and individuals.
                </p>
                <div
                    class="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up delay-300"
                >
                    <NuxtLink
                        to="/register"
                        class="inline-flex justify-center items-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-600/30 transform hover:-translate-y-1"
                    >
                        Get Started Free
                    </NuxtLink>
                    <button
                        class="inline-flex justify-center items-center px-8 py-4 border border-gray-200 text-lg font-bold rounded-full text-gray-700 bg-white hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
                    >
                        <UIcon name="i-heroicons-play-circle" class="w-6 h-6 mr-2 text-gray-500" />
                        Watch Video
                    </button>
                </div>

                <!-- Dashboard Preview Image -->
                <div class="mt-20 relative animate-fade-in-up delay-400">
                    <div
                        class="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl opacity-20 blur-2xl -z-10"
                    ></div>
                    <div
                        class="bg-gray-900 rounded-2xl shadow-2xl border border-gray-800 p-2 overflow-hidden"
                    >
                        <div
                            class="bg-gray-800 rounded-xl overflow-hidden aspect-[16/9] flex items-center justify-center text-gray-500 relative"
                        >
                            <!-- Abstract UI Mockup -->
                            <div class="absolute inset-0 bg-gray-50 flex">
                                <!-- Sidebar Mockup -->
                                <div
                                    class="w-1/6 bg-gray-900 h-full border-r border-gray-800"
                                ></div>
                                <!-- Content Mockup -->
                                <div class="flex-1 bg-white p-6">
                                    <div class="h-8 w-1/3 bg-gray-200 rounded mb-6"></div>
                                    <div class="grid grid-cols-3 gap-4">
                                        <div
                                            class="h-32 bg-blue-50 rounded border border-blue-100"
                                        ></div>
                                        <div
                                            class="h-32 bg-orange-50 rounded border border-orange-100"
                                        ></div>
                                        <div
                                            class="h-32 bg-purple-50 rounded border border-purple-100"
                                        ></div>
                                    </div>
                                    <div
                                        class="mt-6 h-64 bg-gray-50 rounded border border-gray-100"
                                    ></div>
                                </div>
                            </div>
                            <span
                                class="z-10 text-xl font-medium text-gray-800 bg-white/80 px-4 py-2 rounded backdrop-blur border border-gray-200 shadow-sm"
                                >Main Dashboard View</span
                            >
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Trusted By Section -->
        <section class="py-12 bg-white border-b border-gray-100">
            <div class="max-w-7xl mx-auto px-4 text-center">
                <p class="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-6">
                    Trusted by innovative teams
                </p>
                <div
                    class="flex justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500"
                >
                    <!-- Simple generic logos -->
                    <div class="text-2xl font-black text-gray-400 font-serif">ACME</div>
                    <div class="text-2xl font-black text-gray-400 font-sans">Globex</div>
                    <div class="text-2xl font-black text-gray-400 font-mono">Soylent</div>
                    <div class="text-2xl font-black text-gray-400">Umbrella</div>
                    <div class="text-2xl font-black text-gray-400 font-serif italic">Initech</div>
                </div>
            </div>
        </section>

        <!-- Features Section -->
        <section id="features" class="py-24 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center max-w-3xl mx-auto mb-20">
                    <h2 class="text-base text-blue-600 font-semibold tracking-wide uppercase">
                        All-in-one Solution
                    </h2>
                    <p class="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Everything you need to <br />
                        manage your workflow.
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <!-- Feature 1 -->
                    <div
                        class="group relative bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300"
                    >
                        <div
                            class="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300"
                        >
                            <UIcon name="i-heroicons-calendar-days" class="w-8 h-8" />
                        </div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">Better Scheduling</h3>
                        <p class="text-gray-600 leading-relaxed">
                            Stop juggling multiple apps. Plan your day visually with our advanced
                            calendar that integrates tasks and events seamlessly.
                        </p>
                    </div>

                    <!-- Feature 2 -->
                    <div
                        class="group relative bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300"
                    >
                        <div
                            class="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center mb-6 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors duration-300"
                        >
                            <UIcon name="i-heroicons-check-circle" class="w-8 h-8" />
                        </div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">Task Management</h3>
                        <p class="text-gray-600 leading-relaxed">
                            Create tasks, subtasks, and checklists. Assign them to team members and
                            track progress with real-time updates.
                        </p>
                    </div>

                    <!-- Feature 3 -->
                    <div
                        class="group relative bg-white rounded-2xl p-8 border border-gray-100 shadow-lg hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300"
                    >
                        <div
                            class="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-6 text-orange-600 group-hover:bg-orange-600 group-hover:text-white transition-colors duration-300"
                        >
                            <UIcon name="i-heroicons-chart-bar" class="w-8 h-8" />
                        </div>
                        <h3 class="text-xl font-bold text-gray-900 mb-3">Project Analytics</h3>
                        <p class="text-gray-600 leading-relaxed">
                            Get insights into your team's performance. Track time, budget, and
                            deadlines with our powerful reporting tools.
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Visual Feature Block (Left) -->
        <section class="py-24 bg-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex flex-col lg:flex-row items-center gap-16">
                    <div class="lg:w-1/2">
                        <div
                            class="bg-white rounded-2xl shadow-2xl p-4 transform rotate-1 hover:rotate-0 transition-transform duration-500"
                        >
                            <div
                                class="bg-gray-100 aspect-video rounded-xl flex items-center justify-center text-gray-400"
                            >
                                Kanban Board Preview
                            </div>
                        </div>
                    </div>
                    <div class="lg:w-1/2">
                        <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Visual Kanban Boards
                        </h2>
                        <p class="text-lg text-gray-600 mb-8">
                            Visualize your workflow with customizable Kanban boards. Drag and drop
                            tasks between columns, set WIP limits, and identify bottlenecks
                            instantly.
                        </p>
                        <ul class="space-y-4">
                            <li class="flex items-center text-gray-700">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                Customizable columns and workflows
                            </li>
                            <li class="flex items-center text-gray-700">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                Automated triggers and actions
                            </li>
                            <li class="flex items-center text-gray-700">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                Rich task details with attachments
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Pricing Section -->
        <section id="pricing" class="py-24 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center max-w-3xl mx-auto mb-20">
                    <h2 class="text-base text-blue-600 font-semibold tracking-wide uppercase">
                        Pricing
                    </h2>
                    <p class="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
                        Simple pricing for everyone.
                    </p>
                    <p class="mt-4 text-xl text-gray-500">
                        Start for free and upgrade as you grow.
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <!-- Free Plan -->
                    <div
                        class="border border-gray-200 rounded-2xl p-8 hover:shadow-lg transition-shadow bg-white flex flex-col"
                    >
                        <h3 class="text-2xl font-bold text-gray-900">Free</h3>
                        <p class="mt-2 text-gray-500">Perfect for individuals and small tests.</p>
                        <div class="mt-6 flex items-baseline">
                            <span class="text-5xl font-extrabold text-gray-900">$0</span>
                            <span class="ml-1 text-xl font-medium text-gray-500">/mo</span>
                        </div>
                        <ul class="mt-8 space-y-4 flex-1">
                            <li class="flex items-center">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                <span class="text-gray-700">Up to 3 Projects</span>
                            </li>
                            <li class="flex items-center">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                <span class="text-gray-700">Basic Task Management</span>
                            </li>
                            <li class="flex items-center">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                <span class="text-gray-700">Community Support</span>
                            </li>
                        </ul>
                        <div class="mt-8">
                            <NuxtLink
                                to="/register"
                                class="block w-full text-center px-6 py-3 border border-blue-600 rounded-lg text-blue-600 font-semibold hover:bg-blue-50 transition-colors"
                            >
                                Start for Free
                            </NuxtLink>
                        </div>
                    </div>

                    <!-- Pro Plan -->
                    <div
                        class="border border-blue-200 rounded-2xl p-8 hover:shadow-xl transition-shadow bg-blue-50 relative flex flex-col"
                    >
                        <div
                            class="absolute top-0 right-0 -mt-3 -mr-3 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide shadow-sm"
                        >
                            Popular
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900">Pro</h3>
                        <p class="mt-2 text-gray-500">For growing teams and businesses.</p>
                        <div class="mt-6 flex items-baseline">
                            <span class="text-5xl font-extrabold text-gray-900">$29</span>
                            <span class="ml-1 text-xl font-medium text-gray-500">/mo</span>
                        </div>
                        <ul class="mt-8 space-y-4 flex-1">
                            <li class="flex items-center">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                <span class="text-gray-900 font-medium">Unlimited Projects</span>
                            </li>
                            <li class="flex items-center">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                <span class="text-gray-700">Advanced Analytics</span>
                            </li>
                            <li class="flex items-center">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                <span class="text-gray-700">Priority Support</span>
                            </li>
                            <li class="flex items-center">
                                <UIcon
                                    name="i-heroicons-check"
                                    class="w-5 h-5 text-green-500 mr-3"
                                />
                                <span class="text-gray-700">Custom Workflows</span>
                            </li>
                        </ul>
                        <div class="mt-8">
                            <NuxtLink
                                to="/register"
                                class="block w-full text-center px-6 py-3 border border-transparent bg-blue-600 rounded-lg text-white font-semibold hover:bg-blue-700 transition-colors shadow-md"
                            >
                                Get Started
                            </NuxtLink>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Call to Action -->
        <section class="py-24 bg-blue-600">
            <div class="max-w-4xl mx-auto px-4 text-center">
                <h2 class="text-4xl font-bold text-white mb-6">
                    Ready to boost your productivity?
                </h2>
                <p class="text-xl text-blue-100 mb-10">
                    Join thousands of teams who rely on Projectmu to manage their projects and
                    deliver results on time.
                </p>
                <div class="flex flex-col sm:flex-row justify-center gap-4">
                    <NuxtLink
                        to="/register"
                        class="inline-flex justify-center items-center px-8 py-4 border border-transparent text-lg font-bold rounded-full text-blue-600 bg-white hover:bg-gray-100 transition-all shadow-lg"
                    >
                        Get Started for Free
                    </NuxtLink>
                    <button
                        class="inline-flex justify-center items-center px-8 py-4 border border-blue-400 text-lg font-bold rounded-full text-white hover:bg-blue-700 transition-all"
                    >
                        Contact Sales
                    </button>
                </div>
                <p class="mt-6 text-sm text-blue-200">Free plan available. Up to 3 projects.</p>
            </div>
        </section>
    </div>
</template>

<script setup lang="ts">
definePageMeta({
    layout: 'landing'
});

useHead({
    title: 'Projectmu - Project Management Tool',
    meta: [
        {
            name: 'description',
            content: 'The project management tool that helps you organize your work in one place.'
        }
    ]
});
</script>

<style scoped>
.animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out forwards;
    opacity: 0;
    transform: translateY(20px);
}

.delay-100 {
    animation-delay: 0.1s;
}
.delay-200 {
    animation-delay: 0.2s;
}
.delay-300 {
    animation-delay: 0.3s;
}
.delay-400 {
    animation-delay: 0.4s;
}

@keyframes fadeInUp {
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
