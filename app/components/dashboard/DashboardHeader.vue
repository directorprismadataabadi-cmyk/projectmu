<template>
    <header
        class="bg-white h-16 border-b border-gray-200 flex items-center justify-between px-4 flex-shrink-0"
    >
        <div class="flex items-center space-x-4">
            <!-- Add New Button -->
            <button
                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full font-medium text-sm flex items-center shadow-sm transition-colors"
            >
                <UIcon name="i-heroicons-plus" class="w-4 h-4 mr-1.5" />
                Add new
            </button>

            <!-- View Switchers -->
            <div class="flex items-center bg-gray-100 rounded-lg p-1">
                <button
                    class="px-3 py-1.5 rounded-md text-sm font-medium text-gray-500 hover:text-gray-900 flex items-center transition-colors"
                >
                    <UIcon name="i-heroicons-table-cells" class="w-4 h-4 mr-1.5" />
                    Table view
                </button>
                <button
                    class="px-3 py-1.5 rounded-md text-sm font-medium bg-white text-gray-900 shadow-sm flex items-center transition-all"
                >
                    <UIcon name="i-heroicons-view-columns" class="w-4 h-4 mr-1.5" />
                    Kanban board
                </button>
            </div>

            <button class="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <UIcon name="i-heroicons-adjustments-horizontal" class="w-5 h-5" />
            </button>
        </div>

        <!-- Right Side -->
        <div class="flex items-center space-x-4">
            <div class="hidden md:flex relative">
                <UIcon
                    name="i-heroicons-magnifying-glass"
                    class="absolute left-3 top-2.5 w-4 h-4 text-gray-400"
                />
                <input
                    type="text"
                    placeholder="Search"
                    class="bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-100 placeholder-gray-400 w-48 transition-all focus:w-64"
                />
            </div>

            <button class="p-2 text-gray-400 hover:text-gray-600 relative">
                <UIcon name="i-heroicons-bell" class="w-5 h-5" />
                <span
                    class="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"
                ></span>
            </button>

            <img
                class="w-8 h-8 rounded-full border border-gray-200"
                src="https://i.pravatar.cc/150?u=a042581f4e29026704d"
                alt="Profile"
            />
        </div>
    </header>
</template>
