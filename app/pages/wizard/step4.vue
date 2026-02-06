<template>
    <div
        class="min-h-screen bg-gray-900 flex flex-col items-center justify-center p-4 relative"
        @click="closeDropdown"
    >
        <!-- Back Button -->
        <button
            class="absolute top-8 left-8 flex items-center text-gray-400 hover:text-white transition-colors"
            @click="goBack"
        >
            <UIcon name="i-heroicons-chevron-left" class="w-5 h-5 mr-1" />
            Back
        </button>

        <div class="bg-white rounded-xl shadow-xl w-full max-w-4xl overflow-visible relative">
            <!-- Step Badge -->
            <div
                class="absolute top-4 right-4 bg-gray-100 text-gray-500 text-xs font-semibold px-2 py-1 rounded"
            >
                Step 4/6
            </div>

            <div class="p-8 sm:p-12 text-center">
                <h2 class="text-2xl font-bold text-gray-900 mb-8">
                    What is your role in the organization?
                </h2>

                <div class="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto mb-8">
                    <button
                        v-for="role in roles"
                        :key="role"
                        :class="[
                            'px-6 py-3 rounded-lg font-medium transition-all duration-200 min-w-[150px] border',
                            selectedRole === role
                                ? 'bg-blue-500 text-white border-blue-500 shadow-md ring-2 ring-blue-200 ring-offset-1'
                                : 'bg-gray-50 text-gray-700 border-transparent hover:bg-gray-100'
                        ]"
                        @click="selectRole(role)"
                    >
                        {{ role }}
                    </button>
                </div>

                <!-- Phone Number Section (Appears after selection) -->
                <div v-if="selectedRole" class="animate-fade-in-up">
                    <h3 class="text-lg font-medium text-gray-900 mb-4">
                        What’s your phone number?
                    </h3>
                    <div class="max-w-xs mx-auto mb-8 relative">
                        <div class="relative flex items-center">
                            <!-- Country Code Trigger -->
                            <div
                                class="absolute inset-y-0 left-0 flex items-center pl-3 cursor-pointer hover:bg-gray-100 rounded-l-lg pr-2 transition-colors z-10"
                                @click.stop="toggleDropdown"
                            >
                                <img
                                    :src="selectedCountry.flag"
                                    :alt="selectedCountry.code"
                                    class="w-5 h-auto mr-2 rounded-sm shadow-sm"
                                />
                                <span class="text-gray-700 text-sm font-medium">{{
                                    selectedCountry.dialCode
                                }}</span>
                                <UIcon
                                    name="i-heroicons-chevron-down"
                                    class="w-3 h-3 ml-1 text-gray-400"
                                />
                            </div>
                            <input
                                v-model="phoneNumber"
                                type="tel"
                                placeholder="000 000 00 00"
                                class="block w-full pl-24 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-blue-500 focus:border-blue-500 transition-colors"
                            />
                        </div>

                        <!-- Country Dropdown -->
                        <div
                            v-if="isDropdownOpen"
                            class="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-xl border border-gray-100 z-50 text-left overflow-hidden origin-top-left animate-pop-in"
                            @click.stop
                        >
                            <!-- Search -->
                            <div class="p-3 border-b border-gray-100 sticky top-0 bg-white">
                                <div class="relative">
                                    <UIcon
                                        name="i-heroicons-magnifying-glass"
                                        class="absolute left-3 top-2.5 w-4 h-4 text-gray-400"
                                    />
                                    <input
                                        v-model="searchQuery"
                                        type="text"
                                        placeholder="Search"
                                        class="w-full pl-9 pr-3 py-2 bg-gray-50 border border-transparent rounded-md text-sm focus:bg-white focus:border-blue-500 focus:ring-0 transition-colors outline-none"
                                        autofocus
                                    />
                                </div>
                            </div>

                            <!-- Countries List -->
                            <div class="max-h-60 overflow-y-auto">
                                <button
                                    v-for="country in filteredCountries"
                                    :key="country.code"
                                    class="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 transition-colors group"
                                    @click="selectCountry(country)"
                                >
                                    <div class="flex items-center">
                                        <img
                                            :src="country.flag"
                                            :alt="country.code"
                                            class="w-5 h-auto mr-3 rounded-sm shadow-sm"
                                        />
                                        <span
                                            class="text-gray-700 text-sm font-medium group-hover:text-gray-900"
                                            >{{ country.name }}</span
                                        >
                                    </div>
                                    <span class="text-gray-400 text-sm group-hover:text-gray-600">{{
                                        country.dialCode
                                    }}</span>
                                </button>

                                <div
                                    v-if="filteredCountries.length === 0"
                                    class="px-4 py-3 text-sm text-gray-500 text-center"
                                >
                                    No countries found
                                </div>
                            </div>
                        </div>
                    </div>

                    <button
                        class="px-12 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-full font-semibold transition-colors shadow-lg transform active:scale-95"
                        @click="handleContinue"
                    >
                        Continue
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
definePageMeta({
    layout: false
});

const router = useRouter();
const selectedRole = ref<string | null>(null);
const phoneNumber = ref('');
const isDropdownOpen = ref(false);
const searchQuery = ref('');

// Updated with accurate flag URLs and dial codes
const countries = [
    { code: 'ID', name: 'Indonesia', dialCode: '+62', flag: 'https://flagcdn.com/w40/id.png' },
    { code: 'AF', name: 'Afghanistan', dialCode: '+93', flag: 'https://flagcdn.com/w40/af.png' },
    { code: 'AX', name: 'Aland Islands', dialCode: '+358', flag: 'https://flagcdn.com/w40/ax.png' },
    { code: 'AL', name: 'Albania', dialCode: '+355', flag: 'https://flagcdn.com/w40/al.png' },
    { code: 'DZ', name: 'Algeria', dialCode: '+213', flag: 'https://flagcdn.com/w40/dz.png' },
    {
        code: 'AS',
        name: 'American Samoa',
        dialCode: '+1684',
        flag: 'https://flagcdn.com/w40/as.png'
    },
    { code: 'US', name: 'United States', dialCode: '+1', flag: 'https://flagcdn.com/w40/us.png' },
    { code: 'GB', name: 'United Kingdom', dialCode: '+44', flag: 'https://flagcdn.com/w40/gb.png' },
    { code: 'CA', name: 'Canada', dialCode: '+1', flag: 'https://flagcdn.com/w40/ca.png' },
    { code: 'AU', name: 'Australia', dialCode: '+61', flag: 'https://flagcdn.com/w40/au.png' },
    { code: 'DE', name: 'Germany', dialCode: '+49', flag: 'https://flagcdn.com/w40/de.png' },
    { code: 'JP', name: 'Japan', dialCode: '+81', flag: 'https://flagcdn.com/w40/jp.png' },
    { code: 'FR', name: 'France', dialCode: '+33', flag: 'https://flagcdn.com/w40/fr.png' },
    { code: 'IN', name: 'India', dialCode: '+91', flag: 'https://flagcdn.com/w40/in.png' },
    { code: 'CN', name: 'China', dialCode: '+86', flag: 'https://flagcdn.com/w40/cn.png' },
    { code: 'BR', name: 'Brazil', dialCode: '+55', flag: 'https://flagcdn.com/w40/br.png' }
];

const selectedCountry = ref(countries[0]);

const filteredCountries = computed(() => {
    if (!searchQuery.value) return countries;
    const query = searchQuery.value.toLowerCase();
    return countries.filter(
        (c) => c.name.toLowerCase().includes(query) || c.dialCode.includes(query)
    );
});

const roles = [
    'Business owner',
    'Team lead',
    'Project manager',
    'Executive Officer',
    'Specialist / Employee',
    'Other'
];

const goBack = () => {
    router.back();
};

const selectRole = (role: string) => {
    selectedRole.value = role;
};

const toggleDropdown = () => {
    isDropdownOpen.value = !isDropdownOpen.value;
    if (isDropdownOpen.value) {
        searchQuery.value = '';
    }
};

const closeDropdown = () => {
    isDropdownOpen.value = false;
};

interface Country {
    code: string;
    name: string;
    dialCode: string;
    flag: string;
}

const selectCountry = (country: Country) => {
    selectedCountry.value = country;
    isDropdownOpen.value = false;
};

const handleContinue = async () => {
    if (!selectedRole.value) return;

    console.log('Role:', selectedRole.value);
    console.log('Phone:', `${selectedCountry.value.dialCode} ${phoneNumber.value}`);

    // Proceed to next step
    await navigateTo('/wizard/step5');
};
</script>

<style scoped>
.animate-fade-in-up {
    animation: fadeInUp 0.3s ease-out forwards;
}

.animate-pop-in {
    animation: popIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes popIn {
    from {
        opacity: 0;
        transform: scale(0.95);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}
</style>
