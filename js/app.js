// Vue 3 Application for NC Plant Compendium
const { createApp } = Vue;

createApp({
    data() {
        return {
            plants: plantsData,
            searchQuery: '',
            filters: {
                native: 'all',
                type: 'all',
                sun: 'all',
                water: 'all'
            },
            sortBy: 'common',
            selectedPlant: null
        };
    },
    computed: {
        filteredPlants() {
            let filtered = this.plants;

            // Filter by native status
            if (this.filters.native === 'native') {
                filtered = filtered.filter(p => p.native === true);
            } else if (this.filters.native === 'non-native') {
                filtered = filtered.filter(p => p.native === false);
            }

            // Filter by plant type
            if (this.filters.type !== 'all') {
                filtered = filtered.filter(p => 
                    p.type.toLowerCase() === this.filters.type.toLowerCase()
                );
            }

            // Filter by sun requirements
            if (this.filters.sun !== 'all') {
                filtered = filtered.filter(p => 
                    p.sunRequirements.toLowerCase().includes(this.filters.sun.toLowerCase())
                );
            }

            // Filter by water needs
            if (this.filters.water !== 'all') {
                filtered = filtered.filter(p => 
                    p.waterNeeds.toLowerCase() === this.filters.water.toLowerCase()
                );
            }

            // Filter by search query
            if (this.searchQuery) {
                const query = this.searchQuery.toLowerCase();
                filtered = filtered.filter(p => 
                    p.commonName.toLowerCase().includes(query) ||
                    p.scientificName.toLowerCase().includes(query) ||
                    p.type.toLowerCase().includes(query) ||
                    p.description.toLowerCase().includes(query) ||
                    (p.features && p.features.some(f => f.toLowerCase().includes(query)))
                );
            }

            // Sort plants
            filtered = [...filtered].sort((a, b) => {
                switch(this.sortBy) {
                    case 'common':
                        return a.commonName.localeCompare(b.commonName);
                    case 'scientific':
                        return a.scientificName.localeCompare(b.scientificName);
                    case 'type':
                        return a.type.localeCompare(b.type) || a.commonName.localeCompare(b.commonName);
                    default:
                        return 0;
                }
            });

            return filtered;
        }
    },
    methods: {
        viewPlant(plant) {
            this.selectedPlant = plant;
            // Prevent body scroll when modal is open
            document.body.style.overflow = 'hidden';
        },
        resetFilters() {
            this.searchQuery = '';
            this.filters = {
                native: 'all',
                type: 'all',
                sun: 'all',
                water: 'all'
            };
            this.sortBy = 'common';
        }
    },
    watch: {
        selectedPlant(newVal) {
            // Restore body scroll when modal is closed
            if (!newVal) {
                document.body.style.overflow = '';
            }
        }
    }
}).mount('#app');
