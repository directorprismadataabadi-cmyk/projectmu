<template>
    <div class="w-44 bg-white border-r border-gray-200 flex flex-col flex-shrink-0 pt-4">
        <div class="px-4 mb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">
            Tools
        </div>

        <nav class="space-y-1 px-2">
            <a
                href="#"
                class="flex items-center px-3 py-2 text-sm font-medium rounded-lg bg-blue-50 text-blue-600"
            >
                <UIcon name="i-heroicons-check-circle" class="w-5 h-5 mr-3" />
                Tasks
            </a>
            <a
                href="#"
                class="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
                <UIcon name="i-heroicons-calendar" class="w-5 h-5 mr-3 text-gray-400" />
                Calendar
            </a>
            <a
                href="#"
                class="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
                <UIcon name="i-heroicons-document-text" class="w-5 h-5 mr-3 text-gray-400" />
                Notes
            </a>
            <a
                href="#"
                class="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
                <UIcon name="i-heroicons-users" class="w-5 h-5 mr-3 text-gray-400" />
                Members
            </a>
            <a
                href="#"
                class="flex items-center px-3 py-2 text-sm font-medium rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
                <UIcon name="i-heroicons-cog-6-tooth" class="w-5 h-5 mr-3 text-gray-400" />
                Settings
            </a>
        </nav>

        <div class="mt-auto p-4 border-t border-gray-100">
            <button
                class="flex items-center text-xs text-gray-400 hover:text-gray-600 transition-colors"
            >
                <UIcon name="i-heroicons-chevron-left" class="w-3 h-3 mr-1" />
                Hide tools
            </button>
        </div>
    </div>
</template>
