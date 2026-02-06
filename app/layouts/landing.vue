<template>
    <div class="min-h-screen flex flex-col font-sans bg-white text-gray-900">
        <!-- Header -->
        <header
            class="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 transition-all duration-300"
        >
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <!-- Logo -->
                    <div
                        class="flex-shrink-0 flex items-center gap-2 cursor-pointer"
                        @click="$router.push('/')"
                    >
                        <div
                            class="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold"
                        >
                            P
                        </div>
                        <span class="font-bold text-2xl tracking-tight text-gray-900"
                            >Projectmu</span
                        >
                    </div>

                    <!-- Desktop Navigation -->
                    <nav class="hidden md:flex space-x-8">
                        <a
                            href="#features"
                            class="text-gray-600 hover:text-blue-600 font-medium transition-colors"
                            >Features</a
                        >
                        <a
                            href="#solutions"
                            class="text-gray-600 hover:text-blue-600 font-medium transition-colors"
                            >Solutions</a
                        >
                        <a
                            href="#pricing"
                            class="text-gray-600 hover:text-blue-600 font-medium transition-colors"
                            >Pricing</a
                        >
                        <a
                            href="#blog"
                            class="text-gray-600 hover:text-blue-600 font-medium transition-colors"
                            >Blog</a
                        >
                    </nav>

                    <!-- Auth Buttons -->
                    <div class="flex items-center space-x-4">
                        <NuxtLink
                            to="/login"
                            class="text-gray-600 hover:text-blue-600 font-medium transition-colors"
                            >Sign In</NuxtLink
                        >
                        <NuxtLink
                            to="/register"
                            class="hidden md:inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-semibold rounded-full text-white bg-blue-600 hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30"
                        >
                            Start for free
                        </NuxtLink>
                    </div>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1 pt-20">
            <slot />
        </main>

        <!-- Footer -->
        <footer class="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <h4 class="font-bold text-gray-900 mb-4">Product</h4>
                        <ul class="space-y-2 text-sm text-gray-600">
                            <li><a href="#" class="hover:text-blue-600">Features</a></li>
                            <li><a href="#" class="hover:text-blue-600">Pricing</a></li>
                            <li><a href="#" class="hover:text-blue-600">Download</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-bold text-gray-900 mb-4">Company</h4>
                        <ul class="space-y-2 text-sm text-gray-600">
                            <li><a href="#" class="hover:text-blue-600">About Us</a></li>
                            <li><a href="#" class="hover:text-blue-600">Careers</a></li>
                            <li><a href="#" class="hover:text-blue-600">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-bold text-gray-900 mb-4">Resources</h4>
                        <ul class="space-y-2 text-sm text-gray-600">
                            <li><a href="#" class="hover:text-blue-600">Blog</a></li>
                            <li><a href="#" class="hover:text-blue-600">Help Center</a></li>
                            <li><a href="#" class="hover:text-blue-600">API</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 class="font-bold text-gray-900 mb-4">Legal</h4>
                        <ul class="space-y-2 text-sm text-gray-600">
                            <li>
                                <NuxtLink to="/privacy" class="hover:text-blue-600"
                                    >Privacy Policy</NuxtLink
                                >
                            </li>
                            <li>
                                <NuxtLink to="/terms" class="hover:text-blue-600"
                                    >Terms of Service</NuxtLink
                                >
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="pt-8 border-t border-gray-200 text-center text-sm text-gray-500">
                    &copy; {{ new Date().getFullYear() }} Projectmu. All rights reserved.
                </div>
            </div>
        </footer>
    </div>
</template>
