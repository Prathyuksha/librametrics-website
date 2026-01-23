/* ==========================================================================
   MachineHub - Main Application JavaScript
   Handles navigation, search, filtering, and UI interactions
   ========================================================================== */

// ==========================================================================
// Global State
// ==========================================================================
let currentCategory = null;
let currentView = 'grid';
let allMachinesList = [];

// ==========================================================================
// Initialization
// ==========================================================================
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Build flat list of all machines for search
    buildAllMachinesList();

    // Update category counts
    updateCategoryCounts();

    // Update total machines count
    document.getElementById('totalMachines').textContent = allMachinesList.length;

    // Load featured machines
    loadFeaturedMachines();

    // Initialize navigation
    initNavigation();

    // Handle initial hash navigation
    handleHashNavigation();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashNavigation);
}

// Build a flat array of all machines with category info
function buildAllMachinesList() {
    allMachinesList = [];
    for (const [categoryKey, categoryData] of Object.entries(machineData)) {
        categoryData.machines.forEach(machine => {
            allMachinesList.push({
                ...machine,
                categoryKey: categoryKey,
                categoryName: categoryData.name,
                categoryIcon: categoryData.icon
            });
        });
    }
}

// Update the count display for each category
function updateCategoryCounts() {
    for (const [categoryKey, categoryData] of Object.entries(machineData)) {
        const countElement = document.getElementById(`${categoryKey}-count`);
        if (countElement) {
            const count = categoryData.machines.length;
            countElement.textContent = `${count} machine${count !== 1 ? 's' : ''}`;
        }
    }
}

// ==========================================================================
// Navigation
// ==========================================================================
function initNavigation() {
    // Mobile menu toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            const icon = navToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }

    // Mobile dropdown toggle
    const dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        if (toggle) {
            toggle.addEventListener('click', function(e) {
                if (window.innerWidth <= 768) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                }
            });
        }
    });

    // Close mobile menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const icon = navToggle.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });
    });
}

// Handle URL hash navigation
function handleHashNavigation() {
    const hash = window.location.hash.slice(1);

    if (!hash || hash === 'home') {
        showHome();
    } else if (hash === 'all') {
        showAllMachines();
    } else if (hash.startsWith('category/')) {
        const category = hash.replace('category/', '');
        showCategory(category, false);
    } else if (hash.startsWith('machine/')) {
        const [category, machineId] = hash.replace('machine/', '').split('/');
        const machine = findMachine(category, machineId);
        if (machine) {
            showMachineDetail(machine, category);
        }
    }
}

// ==========================================================================
// Page Display Functions
// ==========================================================================
function showHome() {
    hideAllSections();
    document.getElementById('homeSection').style.display = 'block';
    window.location.hash = 'home';
    updateActiveNavLink('Home');
    window.scrollTo(0, 0);
}

function showCategory(categoryKey, updateHash = true) {
    const category = machineData[categoryKey];
    if (!category) return;

    currentCategory = categoryKey;

    hideAllSections();
    document.getElementById('categorySection').style.display = 'block';

    // Update header
    document.getElementById('categoryBreadcrumb').textContent = category.name;
    document.getElementById('categoryTitle').textContent = category.name;
    document.getElementById('categoryDescription').textContent = category.description;
    document.getElementById('categoryHeaderIcon').innerHTML = `<i class="${category.icon}"></i>`;

    // Render machines
    renderCategoryMachines(category.machines, categoryKey);

    if (updateHash) {
        window.location.hash = `category/${categoryKey}`;
    }

    updateActiveNavLink('Categories');
    window.scrollTo(0, 0);
}

function showAllMachines() {
    hideAllSections();
    document.getElementById('allMachinesSection').style.display = 'block';

    renderAllMachines(allMachinesList);

    window.location.hash = 'all';
    updateActiveNavLink('All Machines');
    window.scrollTo(0, 0);
}

function showSearchResults(query, results) {
    hideAllSections();
    document.getElementById('searchResultsSection').style.display = 'block';

    document.getElementById('searchResultsSubtitle').textContent =
        `Found ${results.length} result${results.length !== 1 ? 's' : ''} for "${query}"`;

    renderSearchResults(results);

    updateActiveNavLink(null);
    window.scrollTo(0, 0);
}

function hideAllSections() {
    document.getElementById('homeSection').style.display = 'none';
    document.getElementById('categorySection').style.display = 'none';
    document.getElementById('allMachinesSection').style.display = 'none';
    document.getElementById('searchResultsSection').style.display = 'none';
}

function updateActiveNavLink(linkText) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (linkText && link.textContent.trim().startsWith(linkText)) {
            link.classList.add('active');
        }
    });
}

// ==========================================================================
// Rendering Functions
// ==========================================================================
function renderCategoryMachines(machines, categoryKey) {
    const gridContainer = document.getElementById('machinesGrid');
    const tableBody = document.getElementById('machinesTableBody');

    // Clear existing content
    gridContainer.innerHTML = '';
    tableBody.innerHTML = '';

    if (machines.length === 0) {
        gridContainer.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No machines found</h3>
                <p>Try adjusting your search criteria</p>
            </div>
        `;
        return;
    }

    machines.forEach((machine, index) => {
        // Grid card
        const card = createMachineCard(machine, categoryKey);
        card.style.animationDelay = `${index * 0.05}s`;
        gridContainer.appendChild(card);

        // Table row
        const row = createMachineTableRow(machine, categoryKey);
        tableBody.appendChild(row);
    });
}

function renderAllMachines(machines) {
    const container = document.getElementById('allMachinesGrid');
    container.innerHTML = '';

    if (machines.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No machines found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        return;
    }

    machines.forEach((machine, index) => {
        const card = createMachineCard(machine, machine.categoryKey, true);
        card.style.animationDelay = `${(index % 12) * 0.05}s`;
        container.appendChild(card);
    });
}

function renderSearchResults(results) {
    const container = document.getElementById('searchResultsGrid');
    container.innerHTML = '';

    if (results.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>No machines found</h3>
                <p>Try different search terms</p>
            </div>
        `;
        return;
    }

    results.forEach((machine, index) => {
        const card = createMachineCard(machine, machine.categoryKey, true);
        card.style.animationDelay = `${(index % 12) * 0.05}s`;
        container.appendChild(card);
    });
}

function loadFeaturedMachines() {
    const container = document.getElementById('featuredGrid');
    if (!container) return;

    // Select featured machines from different categories
    const featured = [
        findMachine('testing', 'utm'),
        findMachine('rotating', 'steam-turbine'),
        findMachine('manufacturing', 'cnc-machine'),
        findMachine('heavy', 'tower-crane'),
        findMachine('thermal', 'shell-tube-hx'),
        findMachine('fluid', 'centrifugal-pump')
    ].filter(Boolean);

    container.innerHTML = '';
    featured.forEach((item, index) => {
        if (item) {
            const card = createMachineCard(item.machine, item.categoryKey, true);
            card.style.animationDelay = `${index * 0.1}s`;
            container.appendChild(card);
        }
    });
}

// ==========================================================================
// Card & Row Creation
// ==========================================================================
function createMachineCard(machine, categoryKey, showCategory = false) {
    const card = document.createElement('div');
    card.className = 'machine-card';
    card.onclick = () => showMachineDetail(machine, categoryKey);

    const categoryName = machineData[categoryKey]?.name || categoryKey;

    card.innerHTML = `
        <div class="machine-card-image">
            <i class="fas fa-cogs"></i>
            ${showCategory ? `<span class="machine-card-category">${categoryName}</span>` : ''}
        </div>
        <div class="machine-card-content">
            <h3>${machine.name}</h3>
            <p>${truncateText(machine.description, 120)}</p>
            <div class="machine-card-footer">
                <span class="machine-card-domain">
                    <i class="fas fa-tag"></i>
                    ${machine.domain.split('/')[0].trim()}
                </span>
                <button class="machine-card-btn">
                    View Details <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `;

    return card;
}

function createMachineTableRow(machine, categoryKey) {
    const row = document.createElement('tr');

    row.innerHTML = `
        <td class="machine-name">${machine.name}</td>
        <td class="machine-desc">${truncateText(machine.description, 100)}</td>
        <td class="machine-domain">${machine.domain}</td>
        <td>
            <button class="table-action-btn" onclick="event.stopPropagation(); showMachineDetail(findMachineById('${categoryKey}', '${machine.id}'), '${categoryKey}')">
                View Details
            </button>
        </td>
    `;

    row.style.cursor = 'pointer';
    row.onclick = () => showMachineDetail(machine, categoryKey);

    return row;
}

// ==========================================================================
// Machine Detail Modal
// ==========================================================================
function showMachineDetail(machine, categoryKey) {
    const modal = document.getElementById('machineModal');
    const category = machineData[categoryKey];

    // Update modal content
    document.getElementById('modalTitle').textContent = machine.name;
    document.getElementById('modalCategory').textContent = category?.name || categoryKey;
    document.getElementById('modalDescription').textContent = machine.description;
    document.getElementById('modalWorking').textContent = machine.working;
    document.getElementById('modalDomain').textContent = machine.domain;

    // Update applications
    const appsList = document.getElementById('modalApplications');
    const appsSection = document.getElementById('modalApplicationsSection');

    if (machine.applications && machine.applications.length > 0) {
        appsSection.style.display = 'block';
        appsList.innerHTML = machine.applications
            .map(app => `<li>${app}</li>`)
            .join('');
    } else {
        appsSection.style.display = 'none';
    }

    // Update specifications
    const specsContainer = document.getElementById('modalSpecs');
    const specsSection = document.getElementById('modalSpecsSection');

    if (machine.specifications && Object.keys(machine.specifications).length > 0) {
        specsSection.style.display = 'block';
        specsContainer.innerHTML = Object.entries(machine.specifications)
            .map(([key, value]) => `
                <div class="spec-item">
                    <div class="spec-label">${key}</div>
                    <div class="spec-value">${value}</div>
                </div>
            `)
            .join('');
    } else {
        specsSection.style.display = 'none';
    }

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Update URL hash
    window.location.hash = `machine/${categoryKey}/${machine.id}`;
}

function closeModal() {
    const modal = document.getElementById('machineModal');
    modal.classList.remove('active');
    document.body.style.overflow = '';

    // Go back in hash history or default to current category/home
    if (currentCategory) {
        window.location.hash = `category/${currentCategory}`;
    } else {
        window.history.back();
    }
}

// Close modal on escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// Close modal on overlay click
document.getElementById('machineModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeModal();
    }
});

// ==========================================================================
// Search Functions
// ==========================================================================
function handleSearch(event) {
    if (event.key === 'Enter') {
        performSearch();
    }
}

function performSearch() {
    const query = document.getElementById('searchInput').value.trim();
    if (query.length < 2) return;

    const results = searchMachines(query);
    showSearchResults(query, results);
}

function performHeroSearch() {
    const query = document.getElementById('heroSearchInput').value.trim();
    if (query.length < 2) return;

    const results = searchMachines(query);
    showSearchResults(query, results);
}

function searchMachines(query) {
    const lowerQuery = query.toLowerCase();

    return allMachinesList.filter(machine => {
        return (
            machine.name.toLowerCase().includes(lowerQuery) ||
            machine.description.toLowerCase().includes(lowerQuery) ||
            machine.domain.toLowerCase().includes(lowerQuery) ||
            machine.working.toLowerCase().includes(lowerQuery) ||
            (machine.applications && machine.applications.some(app =>
                app.toLowerCase().includes(lowerQuery)
            ))
        );
    });
}

// ==========================================================================
// Filter & Sort Functions
// ==========================================================================
function filterCategoryMachines() {
    const searchQuery = document.getElementById('categorySearchInput').value.toLowerCase();
    const category = machineData[currentCategory];

    if (!category) return;

    const filtered = category.machines.filter(machine => {
        return (
            machine.name.toLowerCase().includes(searchQuery) ||
            machine.description.toLowerCase().includes(searchQuery) ||
            machine.domain.toLowerCase().includes(searchQuery)
        );
    });

    renderCategoryMachines(filtered, currentCategory);
}

function sortMachines() {
    const sortValue = document.getElementById('sortSelect').value;
    const searchQuery = document.getElementById('categorySearchInput').value.toLowerCase();
    const category = machineData[currentCategory];

    if (!category) return;

    let filtered = category.machines.filter(machine => {
        return (
            machine.name.toLowerCase().includes(searchQuery) ||
            machine.description.toLowerCase().includes(searchQuery) ||
            machine.domain.toLowerCase().includes(searchQuery)
        );
    });

    // Sort
    if (sortValue === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === 'name-desc') {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    }

    renderCategoryMachines(filtered, currentCategory);
}

function filterAllMachines() {
    const searchQuery = document.getElementById('allMachinesSearchInput').value.toLowerCase();
    const categoryFilter = document.getElementById('categoryFilter').value;
    const sortValue = document.getElementById('allSortSelect').value;

    let filtered = allMachinesList.filter(machine => {
        const matchesSearch = (
            machine.name.toLowerCase().includes(searchQuery) ||
            machine.description.toLowerCase().includes(searchQuery) ||
            machine.domain.toLowerCase().includes(searchQuery)
        );

        const matchesCategory = categoryFilter === 'all' || machine.categoryKey === categoryFilter;

        return matchesSearch && matchesCategory;
    });

    // Sort
    if (sortValue === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortValue === 'name-desc') {
        filtered.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortValue === 'category') {
        filtered.sort((a, b) => a.categoryName.localeCompare(b.categoryName));
    }

    renderAllMachines(filtered);
}

// ==========================================================================
// View Toggle
// ==========================================================================
function toggleView(view) {
    currentView = view;

    const gridContainer = document.getElementById('machinesGrid');
    const tableContainer = document.getElementById('machinesTable');
    const gridBtn = document.getElementById('gridViewBtn');
    const tableBtn = document.getElementById('tableViewBtn');

    if (view === 'grid') {
        gridContainer.style.display = 'grid';
        tableContainer.style.display = 'none';
        gridBtn.classList.add('active');
        tableBtn.classList.remove('active');
    } else {
        gridContainer.style.display = 'none';
        tableContainer.style.display = 'block';
        gridBtn.classList.remove('active');
        tableBtn.classList.add('active');
    }
}

// ==========================================================================
// Utility Functions
// ==========================================================================
function findMachine(categoryKey, machineId) {
    const category = machineData[categoryKey];
    if (!category) return null;

    const machine = category.machines.find(m => m.id === machineId);
    if (!machine) return null;

    return { machine, categoryKey };
}

function findMachineById(categoryKey, machineId) {
    const category = machineData[categoryKey];
    if (!category) return null;

    return category.machines.find(m => m.id === machineId);
}

function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
}

// ==========================================================================
// Smooth Scroll for Anchor Links
// ==========================================================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#' || href.startsWith('#category') || href.startsWith('#machine')) {
            return; // Let the hash navigation handle these
        }

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
