const repositoryList = document.querySelector("#repository-list");
const status = document.querySelector("#status");

function formatStarredDate(date) {
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  }).format(new Date(date));
}

function renderRepository(repository) {
  const item = document.createElement("li");
  item.className = "repository";

  const heading = document.createElement("h2");
  const link = document.createElement("a");
  link.href = repository.url;
  link.textContent = repository.repository;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  heading.append(link);

  const description = document.createElement("p");
  description.textContent = repository.description;

  const metadata = document.createElement("p");
  metadata.className = "metadata";
  metadata.textContent = `${repository.language} · Starred ${formatStarredDate(repository.starred_at)}`;

  item.append(heading, description, metadata);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }

    const repositories = await response.json();
    repositoryList.replaceChildren(...repositories.map(renderRepository));
    status.textContent = repositories.length
      ? ""
      : "No starred repositories yet.";
  } catch (error) {
    status.textContent = "Could not load starred repositories. Please try again later.";
    console.error(error);
  }
}

loadRepositories();
