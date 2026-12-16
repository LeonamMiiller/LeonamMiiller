<Hero :lang="$params.lang" />

## {{ $params.localization.pages.home.about }} {#about}

<ProfileSummary :lang="$params.lang" />

## {{ $params.localization.pages.home.featuredSkills }} {#featured-skills}

<SkillGrid :lang="$params.lang" :limit="10" />

## {{ $params.localization.pages.home.featuredProjects }} {#featured-projects}

<ProjectGrid :lang="$params.lang" :limit="4" />

## {{ $params.localization.pages.home.workTogether }} {#work-together}

{{ $params.localization.pages.home.workIntro }}
{{ $params.localization.pages.home.contactPrefix }} [{{ $params.localization.pages.home.contactLink }}](./contact){{ $params.localization.pages.home.contactSuffix }}
