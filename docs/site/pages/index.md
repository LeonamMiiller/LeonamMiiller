<Hero :lang="$params.lang" />

<section id="about">
  <h2>{{ $params.localization.pages.home.about }}</h2>
  <ProfileSummary :paragraphs="$params.localization.profile.summary" />
</section>

## {{ $params.localization.pages.home.featuredSkills }} {#featured-skills}

<SkillGrid :lang="$params.lang" :limit="10" />

## {{ $params.localization.pages.home.workTogether }} {#work-together}

{{ $params.localization.pages.home.workIntro }}
{{ $params.localization.pages.home.contactPrefix }} {{ $params.localization.pages.home.contactSuffix }}
<ContactCards :lang="$params.lang" />
