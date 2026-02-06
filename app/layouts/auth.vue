<template>
    <div
        class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8"
    >
        <div class="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl">
            <div class="text-center cursor-pointer" @click="$router.push('/')">
                <div
                    class="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-600 text-white font-bold text-2xl mb-4"
                >
                    P
                </div>
                <h2 class="mt-2 text-3xl font-extrabold text-gray-900">Projectmu</h2>
            </div>
            <slot />
        </div>
    </div>
</template>
