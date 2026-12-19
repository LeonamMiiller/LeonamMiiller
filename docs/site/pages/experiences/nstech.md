<ExperienceHeading
  :lang="$params.lang"
  company-id="nstech"
  :heading="$params.localization.pages.experience.companies.nstech.heading"
  :abbreviated="$params.page === 'experience'"
/>

{{ $params.localization.pages.experience.companies.nstech.intro }}

<section v-for="section in $params.localization.pages.experience.companies.nstech.sections" :key="section.heading">
  <h3>{{ section.heading }}</h3>
  <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
</section>
