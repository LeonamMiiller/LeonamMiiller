<ExperienceHeading
  :lang="$params.lang"
  company-id="linx"
  :heading="$params.localization.pages.experience.companies.linx.heading"
  :abbreviated="$params.page === 'experience'"
/>

{{ $params.localization.pages.experience.companies.linx.intro }}

<section v-for="section in $params.localization.pages.experience.companies.linx.sections" :key="section.heading">
  <h3>{{ section.heading }}</h3>
  <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
</section>
