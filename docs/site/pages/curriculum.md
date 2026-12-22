# {{ $params.localization.pages.curriculum.heading }} {#curriculum}

## {{ $params.localization.pages.curriculum.summaryTitle }} {#objective}

<ProfileSummary :paragraphs="$params.localization.pages.curriculum.summary" />

## {{ $params.localization.pages.curriculum.skills }} {#skills}

<SkillGrid :lang="$params.lang" />

## {{ $params.localization.pages.curriculum.experience }} {#experience}

<ExperienceTimeline :lang="$params.lang" />

## {{ $params.localization.pages.curriculum.education }} {#education}

<EducationList :lang="$params.lang" />

[{{ $params.localization.pages.certifications.heading }} · {{ $params.localization.pages.certifications.issuer }}](./certifications)

## {{ $params.localization.pages.curriculum.personalData }} {#personal-data}

<PersonalData :lang="$params.lang" />

## {{ $params.localization.pages.curriculum.references }} {#references}

<ReferenceList :lang="$params.lang" />
