<template>
    <div
        class="flex flex-col h-screen w-64 bg-[#0f172a] text-white border-r border-gray-800 flex-shrink-0"
    >
        <!-- Top Section: Org & Plan -->
        <div class="p-4 space-y-3">
            <!-- Org Dropdown -->
            <div
                class="flex items-center space-x-2 px-2 py-1 hover:bg-white/5 rounded-lg cursor-pointer transition-colors"
            >
                <div
                    class="w-6 h-6 rounded-full bg-purple-500 flex items-center justify-center text-xs font-bold"
                >
                    K
                </div>
                <span class="font-medium text-sm flex-1 truncate">Kreatif</span>
                <UIcon name="i-heroicons-chevron-down" class="w-4 h-4 text-gray-400" />
            </div>

            <!-- Free Trial Banner -->
            <div class="px-2">
                <div class="text-xs text-orange-400 mb-2">Free trial: 13 days</div>
                <button
                    class="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-1.5 rounded-lg transition-colors"
                >
                    Upgrade plan
                </button>
            </div>

            <!-- Search -->
            <div class="relative px-2">
                <UIcon
                    name="i-heroicons-magnifying-glass"
                    class="absolute left-5 top-2.5 w-4 h-4 text-gray-500"
                />
                <input
                    type="text"
                    placeholder="Search"
                    class="w-full bg-transparent border-none text-sm text-gray-300 placeholder-gray-600 focus:ring-0 pl-8 p-1"
                />
            </div>
        </div>

        <!-- Main Navigation -->
        <div class="flex-1 overflow-y-auto custom-scrollbar px-2 space-y-6">
            <!-- Primary Links -->
            <nav class="space-y-1">
                <NuxtLink
                    to="/my-work"
                    class="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                >
                    <UIcon name="i-heroicons-user-circle" class="w-5 h-5" />
                    <span class="text-sm">My work</span>
                </NuxtLink>
                <NuxtLink
                    to="/projects-all"
                    class="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
                >
                    <UIcon name="i-heroicons-briefcase" class="w-5 h-5" />
                    <span class="text-sm">All projects</span>
                </NuxtLink>
            </nav>

            <!-- Teams Section -->
            <div>
                <div
                    class="flex items-center justify-between px-3 mb-2 group cursor-pointer text-gray-500 hover:text-gray-300"
                >
                    <div class="flex items-center space-x-1">
                        <UIcon name="i-heroicons-chevron-down" class="w-3 h-3" />
                        <span class="text-xs font-semibold uppercase tracking-wider">Teams</span>
                    </div>
                    <UIcon
                        name="i-heroicons-plus"
                        class="w-3 h-3 opacity-0 group-hover:opacity-100"
                    />
                </div>
                <nav class="space-y-1">
                    <div
                        class="px-3 py-1.5 text-sm text-gray-400 hover:text-white cursor-pointer hover:bg-white/5 rounded-lg"
                    >
                        Core team
                    </div>
                </nav>
            </div>

            <!-- Projects Section -->
            <div>
                <div
                    class="flex items-center justify-between px-3 mb-2 group cursor-pointer text-gray-500 hover:text-gray-300"
                >
                    <div class="flex items-center space-x-1">
                        <UIcon name="i-heroicons-chevron-down" class="w-3 h-3" />
                        <span class="text-xs font-semibold uppercase tracking-wider">Projects</span>
                    </div>
                    <UIcon
                        name="i-heroicons-plus"
                        class="w-3 h-3 opacity-0 group-hover:opacity-100"
                    />
                </div>
                <nav class="space-y-1">
                    <NuxtLink
                        to="/dashboard"
                        class="flex items-center space-x-3 px-3 py-2 rounded-lg bg-blue-900/40 text-blue-100 border-l-2 border-blue-500"
                    >
                        <span class="text-sm truncate">Onboarding Checklist</span>
                    </NuxtLink>
                </nav>
            </div>
        </div>

        <!-- Bottom Section -->
        <div class="p-4 space-y-4 border-t border-gray-800/50">
            <!-- Invite People -->
            <button
                class="w-full flex items-center justify-center space-x-2 px-3 py-2 rounded-lg border border-gray-700 hover:bg-gray-800 text-gray-300 hover:text-white transition-colors text-sm"
            >
                <UIcon name="i-heroicons-user-plus" class="w-4 h-4" />
                <span>Invite people</span>
            </button>

            <!-- Help Section -->
            <div>
                <div
                    class="flex items-center justify-between px-1 mb-2 group cursor-pointer text-gray-500 hover:text-gray-300"
                >
                    <div class="flex items-center space-x-1">
                        <span class="text-sm font-medium">Need help?</span>
                    </div>
                </div>

                <!-- User Profile -->
                <div class="flex items-center space-x-3 mt-4 pt-4 border-t border-gray-800/50">
                    <img
                        class="w-8 h-8 rounded-full bg-gray-700 object-cover"
                        src="https://i.pravatar.cc/150?u=abbos"
                        alt="User"
                    />
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-white truncate">Abbos Norkulov</p>
                        <p class="text-xs text-gray-500 truncate">Onboarding manager</p>
                    </div>
                    <UIcon name="i-heroicons-chevron-up" class="w-4 h-4 text-gray-500 mb-4" />
                </div>

                <div class="mt-4 space-y-2">
                    <button
                        class="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-full transition-colors"
                    >
                        Ask question
                    </button>
                    <button
                        class="w-full border border-gray-700 hover:bg-gray-800 text-gray-300 text-sm font-medium py-2 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    >
                        <UIcon name="i-heroicons-video-camera" class="w-4 h-4" />
                        <span>Book a demo</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
    width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-track {
    background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
    background: #334155;
    border-radius: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: #475569;
}
</style>
