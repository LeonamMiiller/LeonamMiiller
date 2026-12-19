<ExperienceHeading
  :lang="$params.lang"
  company-id="a3q"
  :heading="$params.localization.pages.experience.companies.a3q.heading"
  :abbreviated="$params.page === 'experience'"
/>

{{ $params.localization.pages.experience.companies.a3q.intro }}

<section v-for="section in $params.localization.pages.experience.companies.a3q.sections" :key="section.heading">
  <h3>{{ section.heading }}</h3>
  <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
</section>
