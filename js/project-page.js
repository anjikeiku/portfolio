
document.addEventListener('DOMContentLoaded', async function () {

    const projectId = document.body.dataset.project;

    try {

        const project = await getProjectData(projectId);

        if (!project) return;

        // PROJECT NAME
        const projectName = document.getElementById('project-name');

        projectName.textContent = project.name;

        // PROJECT IMAGE
        const image = document.getElementById('project-image');

        if (image) {
            image.src = sitePath(project.image);
            image.alt = project.name;
        }

        // PROJECT TAGS
        const tagContainer = document.getElementById('project-tags');

        if (tagContainer) {

            tagContainer.replaceChildren();

            Object.entries(project.groupedTags).forEach(
                function ([category, tags]) {

                    const group = document.createElement('div');
                    group.classList.add('tag-group');

                    const heading = document.createElement('h4');
                    heading.textContent = category;

                    const list = document.createElement('ul');

                    tags.forEach(function (tag) {

                        const li = document.createElement('li');

                        li.textContent = tag;

                        list.appendChild(li);

                    });

                    group.appendChild(heading);
                    group.appendChild(list);

                    tagContainer.appendChild(group);

                }
            );

        }

    } catch (error) {

        console.error('Project loading error:', error);

    }

});
