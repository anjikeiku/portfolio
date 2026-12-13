
//WORK CATEGORIES
const workCategories = {
    design: [
        'creative direction',
        'brand identity',
        'brand design',
        'graphic design',
        'logo design',
        'print layout',
        'copywriting',
        'print',
        'poster',
        'packaging',
        'social media',
        'event coordination'
    ],

    illustration: [
        'illustration',
        'character design',
        'mascot design'
    ],

    '3d': [
        'blender',
        '3d modeling',
        '3d rendering',
        'autodesk',
        '3dsmax',
        'maya'
    ]
};


//DETERMINE PROJECT CATEGORY
function getWorkCategory(tags) {

    const normalizedTags = tags.map(tag =>
        tag.toLowerCase().trim()
    );

    //Check project tags in their original order
    for (const tag of normalizedTags) {

        for (const [category, categoryTags] of
            Object.entries(workCategories)) {

            if (categoryTags.includes(tag)) {
                return category;
            }
        }
    }

    return null;
}


//PREPARE PROJECT CARD
function prepareProjectCard(project) {

    const tagList = project.querySelector('.project-tags');

    if (!tagList) return;

    const tags = Array.from(
        tagList.querySelectorAll('li')
    );

    //Hide tags after third
    tags.slice(3).forEach(tag => {
        tag.style.display = 'none';
    });

    //Add indicator if more than 3 tags
    if (tags.length > 3) {

        const moreTags = document.createElement('li');

        const hiddenCount = tags.length - 3;

        moreTags.textContent = `+${hiddenCount} more`;

        moreTags.classList.add('more-tags');

        tagList.appendChild(moreTags);
    }
}


//LOAD WORKS
document.addEventListener('DOMContentLoaded', async function () {

    const worksContainer = document.getElementById('works-container');

    if (!worksContainer) return;

    try {

        //FETCH PROJECT DATA
        const response = await fetch(sitePath('projects.html'));

        if (!response.ok) {
            throw new Error('Could not load projects.html');
        }

        const html = await response.text();

        //PARSE HTML
        const parser = new DOMParser();

        const documentData = parser.parseFromString(
            html,
            'text/html'
        );

        //GET PROJECT CARDS
        const projects = Array.from(
            documentData.querySelectorAll('.project-card')
        );

        //SORT PROJECTS ALPHABETICALLY
        projects.sort((a, b) => {

            const nameA = a.querySelector('h3')?.textContent.trim() || '';
            const nameB = b.querySelector('h3')?.textContent.trim() || '';

            return nameA.localeCompare(nameB);

        });


        //CREATE CATEGORY CONTAINERS
        const groupedProjects = {
            design: [],
            illustration: [],
            '3d': []
        };


        //CATEGORIZE PROJECTS
        projects.forEach(project => {

            //Get project tags
            const tags = Array.from(
                project.querySelectorAll('.project-tags li')
            ).map(tag => tag.textContent.trim());

            //Determine category
            const category = getWorkCategory(tags);

            if (category) {
                groupedProjects[category].push(project);
            }

        });


        //DISPLAY PROJECTS
        Object.entries(groupedProjects).forEach(
            ([category, categoryProjects]) => {

                //Skip empty categories
                if (categoryProjects.length === 0) return;

                //CREATE SECTION
                const section = document.createElement('section');

                section.classList.add('work-category');

                section.dataset.category = category;

                //CREATE HEADING
                const heading = document.createElement('h2');
                heading.classList.add('matemasie');

                heading.innerText =
                    category === '3d'
                        ? '3D'
                        : category.charAt(0).toUpperCase() +
                          category.slice(1);

                //CREATE LINEBREAK
                const linebreak = document.createElement('div');
                linebreak.classList.add('linebreak');

                //CREATE PROJECT GRID
                const grid = document.createElement('div');
                grid.classList.add('project-grid');


                //ADD ORIGINAL PROJECT CARDS
                categoryProjects.forEach(project => {

                    //Prepare card using sister project logic
                    prepareProjectCard(project);

                    //Move original card into grid
                    grid.appendChild(project);

                });

                //ASSEMBLE SECTION
                section.appendChild(heading);
                
                section.appendChild(linebreak);

                section.appendChild(grid);

                worksContainer.appendChild(section);
            }
        );

    } catch (error) {
        console.error('Error loading Works page:', error);
    }

});