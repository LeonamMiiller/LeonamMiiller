<ExperienceHeading
  :lang="$params.lang"
  company-id="maker"
  :heading="$params.localization.pages.experience.companies.maker.heading"
  :abbreviated="$params.page === 'experience'"
/>

{{ $params.localization.pages.experience.companies.maker.intro }}

<section v-for="section in $params.localization.pages.experience.companies.maker.sections" :key="section.heading">
  <h3>{{ section.heading }}</h3>
  <p v-for="paragraph in section.paragraphs" :key="paragraph">{{ paragraph }}</p>
</section>
