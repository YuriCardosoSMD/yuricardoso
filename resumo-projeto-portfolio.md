This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
.github/
  workflows/
    ci.yml
licenses/
  IBMPlexMono-OFL.txt
  IBMPlexSans-OFL.txt
  RussoOne-OFL.txt
  SpaceGrotesk-OFL.txt
public/
  assets/
    foto.jpeg
  demos/
    atividade-landingpage/
      src/
        scss/
          abstracts/
            _functions.scss
            _include-media.scss
            _mixins.scss
            _variables.scss
          base/
            _base.scss
            _helpers.scss
            _typography.scss
          components/
            _buttons.scss
            _forms.scss
          layout/
            _features.scss
            _footer.scss
            _header.scss
            _hero.scss
            _main.scss
          _normalize.scss
          style.scss
      .gitignore
      index.html
      README.md
    conversor-de-moedas/
      index.html
      script.js
      styles.css
    site-blog/
      dark_mode/
        images/
          banner.jpg
          blog-1.jpg
          blog-2.png
          blog-3.jpg
          blog-4.jpg
          user.png
        index.html
      images/
        banner.jpg
        blog-1.jpg
        blog-2.png
        blog-3.jpg
        blog-4.jpg
        user.png
      index.html
      script.js
      style.css
    site-climetempoapi/
      index.html
      scripts.js
      styles.css
    site-clonedesite/
      img/
        bars.png
        favicon.jpg
        favicon.png
        google.png
        logo.jpg
        mic.png
        search.png
      index.html
      pesquisaporvoz.html
      README.md
      script.js
      style.css
    site-dashboard/
      images/
        a-silent-voice.jpg
        akame-ga-kill.jpg
        angel-beats.jpg
        boku-no-hero-academia-season1.jpg
        boku-no-hero-academia-season2.jpg
        boku-no-hero-academia-season3.jpg
        code-gass.jpg
        death-note.jpg
        erased.jpg
        fullmetal-alchemist-brotherhood.jpg
        hunter-x-hunter.jpg
        jujustu-kaisen.jpg
        kimestu-no-yaiba.jpg
        kimi-no-na-wa.jpg
        naruto-shippuden.jpg
        naruto.jpg
        no-game-no-life.jpg
        noragami.jpg
        one-piece.jpg
        one-punch-man.jpg
        rezero.jpg
        shingeki-no-kyojin-season1.jpg
        shingeki-no-kyojin-season2.jpg
        shingeki-no-kyojin-season3-part2.jpg
        shingeki-no-kyojin-season3.jpg
        steins-gate.jpg
        sword-art-online.jpg
        tokyo-ghoul.jpg
        toradora.jpg
        your-lie-in-april.jpg
      styles/
        reset.css
        style.css
      index.html
      script.js
    site-evento/
      fotos1/
        02.webp
        03.webp
        aemyworld.jpg
        AESPA_LOGO.webp
        aespa01.webp
        aespa02.jpg
        aespa03.webp
        aespa04.webp
        aespa05.jpg
        blackmamba.webp
        dreams.webp
        girls.jpg
        logo.png
        logo01.png
        my world.jpg
        nextlevel.png
        sevage.jpg
      index.html
      script.js
      style.css
    site-fotografia/
      midia/
        006.jpg
        007.jpg
        008.jpg
        008.webp
        chihiro.jpg
        favicon.ico
        footer.jpg
        imagem002.jpg
        imagem003.jpg
        imagem004.jpg
        imagem01.webp
        last.jpg
        materiasrepositorio-1504618490-1.jpeg
        paleta.webp
        perfect-blue.webp
        suspiria.jpg
      style/
        style.css
      typewriting-master/
        LICENSE
        README.md
        typewriting.js
        typewriting.min.js
      index.html
    site-jogo/
      audios/
        adele.mp3
        anitta.mp3
        ariana-grande.mp3
        beyonce.mp3
        billie-eilish.mp3
        bruno-mars.mp3
        demi-lovato.mp3
        doja-cat.mp3
        dua-lipa.mp3
        halsey.mp3
        katy-perry.mp3
        lady-gaga.mp3
        lana-del-rey.mp3
        lisa.mp3
        michael-jackson.mp3
        miley-cyrus.mp3
        rihanna.mp3
        shakira.mp3
        sza.mp3
        taylor-swift.mp3
      images/
        adele.png
        anitta.png
        ariana-grande.png
        beyonce.png
        billie-eilish.png
        bruno-mars.png
        demi-lovato.png
        doja-cat.png
        dua-lipa.png
        halsey.png
        katy-perry.png
        lady-gaga.png
        lana-del-rey.png
        lisa.png
        michael-jackson.png
        miley-cyrus.png
        POP CULTURE.png
        PS Game.png
        rihanna.png
        shakira.png
        sza.png
        taylor-swift.png
      pages/
        game.html
      scripts/
        game.js
        login.js
      styles/
        game.css
        login.css
        reset.css
      index.html
    site-quiz/
      imagens/
        collei-sucrose-Windblume-official-desktop-wallpaper-genshin-1200x675.jpg
        favicon.ico
        imagem2.jpg
        psicon.jpg
        README.md
      midia/
        musica001.mp3
        musica002.mp3
        musica003.mp3
        musica004.mp3
        musica005.mp3
        musica006.mp3
        musica007.mp3
        musica008.mp3
        musica009.mp3
        musica010.mp3
        README.md
      style/
        style.css
      index.html
      script.js
  curriculo-yuri-cardoso.pdf
  favicon.svg
  icon-192.png
  icon-512.png
  og-image.png
  og-image.svg
src/
  actions/
    contact.ts
  app/
    api/
      chat/
        route.ts
    contato/
      page.tsx
    projetos/
      [slug]/
        page.tsx
      page.tsx
    servicos/
      page.tsx
    sobre/
      page.tsx
    error.tsx
    global-error.tsx
    globals.css
    layout.tsx
    manifest.ts
    not-found.tsx
    page.tsx
    robots.ts
    sitemap.ts
  assets/
    atividade-landingpage.webp
    Cartao_de_Perfil_Responsivo.webp
    projeto-budgetai.webp
    projeto-curriculoia.webp
    projeto-diffusion.webp
    projeto-estoque.webp
    projeto-mandacaru.webp
    projeto-portfolio.webp
    projeto-viacep.webp
    site-blog.webp
    site-clima.webp
    site-clonedesite.webp
    site-dashboard.webp
    site-evento.webp
    site-fotografia.webp
    site-jogo.webp
    site-quiz.webp
  components/
    ai/
      assistant-context.tsx
      assistant-launcher.tsx
      portfolio-assistant.tsx
    layout/
      app-shell.tsx
      Footer.tsx
      Header.tsx
    sections/
      about-view.tsx
      contact-form.tsx
      contact-view.tsx
      home-sections.tsx
      project-detail.tsx
      projects-catalog.tsx
      services-view.tsx
    ui/
      badge.tsx
      button.tsx
      command.tsx
      dialog.tsx
      input.tsx
      label.tsx
      sheet.tsx
      textarea.tsx
    command-palette.tsx
    HeroPhoto.tsx
    LivingSchematic.tsx
    Logo.tsx
    providers.tsx
    SocialLinks.tsx
    StackSection.tsx
    TestimonialsSection.tsx
    ToolsStrip.tsx
  data/
    ai-context.ts
    certificates.ts
    education.ts
    events.ts
    experiences.ts
    profile.ts
    projects.ts
    services.ts
    stack.ts
    testimonials.ts
    tools.ts
  features/
    audience/
      audienceContext.ts
      AudienceProvider.tsx
      AudienceSwitch.tsx
    projects/
      previews/
        ProjectVisual.tsx
      ProjectCard.tsx
    theme/
      themeContext.ts
      ThemeProvider.tsx
      ThemeToggle.tsx
  i18n/
    en-US.ts
    languageContext.ts
    LanguageProvider.tsx
    LanguageSwitch.tsx
    pt-BR.ts
    useResumeUrl.ts
  lib/
    schemas/
      contact.ts
    rate-limit.ts
    url-preference.ts
    utils.ts
  test/
    ai-context.test.ts
    contact-action.test.ts
    contact-form.test.tsx
    contact-schema.test.ts
    error-page.test.tsx
    i18n.test.tsx
    projects.test.tsx
    rate-limit.test.ts
    resume.test.ts
    setup.ts
    theme.test.tsx
    url-preference.test.tsx
  types/
    index.ts
    next-images.d.ts
.editorconfig
.env.example
.gitattributes
.gitignore
AGENTS.md
eslint.config.js
next.config.ts
package.json
postcss.config.mjs
README.md
tsconfig.json
vitest.config.ts
````

# Files

## File: .github/workflows/ci.yml
````yaml
# Workflow de verificação contínua (CI) para Next.js
name: Verify Next.js App

on:
  push:
    branches: ["main"]
  pull_request:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read

concurrency:
  group: "ci-${{ github.ref }}"
  cancel-in-progress: true

jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Lint
        run: npm run lint

      - name: Typecheck
        run: npm run typecheck

      - name: Test
        run: npm test

      - name: Build
        run: npm run build
````

## File: licenses/IBMPlexMono-OFL.txt
````
Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ThinItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLight.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-ExtraLightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Light.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-LightItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Regular.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Italic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Medium.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-MediumItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-SemiBoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-Bold.ttf: Copyright 2017 IBM Corp. All rights reserved. IBMPlexMono-BoldItalic.ttf: Copyright 2017 IBM Corp. All rights reserved.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
````

## File: licenses/IBMPlexSans-OFL.txt
````
Copyright 2019 IBM Corp. All rights reserved. IBMPlexSans-Italic[wdth,wght].ttf: Copyright 2019 IBM Corp. All rights reserved.

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
````

## File: licenses/RussoOne-OFL.txt
````
Copyright (c) 2011-2012, Jovanny Lemonad (lemonad@jovanny.ru), with Reserved Font Name "Russo"

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
````

## File: licenses/SpaceGrotesk-OFL.txt
````
Copyright 2020 The Space Grotesk Project Authors (https://github.com/floriankarsten/space-grotesk)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
http://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
````

## File: public/demos/atividade-landingpage/src/scss/abstracts/_functions.scss
````scss
// --------------------------------------------------------------------
// Retrieve Font Size -------------------------------------------------
// Used in _mixins.scss [@mixin font-size] ----------------------------
// --------------------------------------------------------------------
@function get-font-size($size, $elem) {
	@return nth(map-get(map-get($font__scale, $elem), $size), 1);
}

// --------------------------------------------------------------------
// Retrieve Line Height -----------------------------------------------
// Used in _mixins.scss [@mixin font-size] ----------------------------
// --------------------------------------------------------------------
@function get-line-height($size, $elem) {
	@return nth(map-get(map-get($font__scale, $elem), $size), 2);
}

// --------------------------------------------------------------------
// Retrieve Kerning ---------------------------------------------------
// Used in _mixins.scss [@mixin font-size] ----------------------------
// --------------------------------------------------------------------
@function get-kerning($size, $elem) {
	@return nth(map-get(map-get($font__scale, $elem), $size), 3);
}

// --------------------------------------------------------------------
// Retrieve Font Family -----------------------------------------------
// Used in _mixins.scss [@mixin font-family] --------------------------
// --------------------------------------------------------------------
@function get-font-family($elem) {
	@return map-get($font__family, $elem);
}

// --------------------------------------------------------------------
// Retrieve Font Weight -----------------------------------------------
// Used in _mixins.scss [@mixin font-weight] --------------------------
// --------------------------------------------------------------------
@function get-font-weight($elem) {
	@return map-get($font__weight, $elem);
}

// --------------------------------------------------------------------
// Retrieve Padding of Content Area Elements --------------------------
// Used in _mixins.scss [@mixin font-size] ----------------------------
// --------------------------------------------------------------------
@function get-content-padding($elem) {
	@return map-get($content__padding, $elem);
}

// --------------------------------------------------------------------
// Retrieve Colors ----------------------------------------------------
// Usage: color(typography, 1) ----------------------------------------------
// --------------------------------------------------------------------
@function color($elem, $variant) {
	@return map-get(map-get($color, $elem), $variant);
}
````

## File: public/demos/atividade-landingpage/src/scss/abstracts/_include-media.scss
````scss
@charset "UTF-8";

//     _            _           _                           _ _
//    (_)          | |         | |                         | (_)
//     _ _ __   ___| |_   _  __| | ___   _ __ ___   ___  __| |_  __ _
//    | | '_ \ / __| | | | |/ _` |/ _ \ | '_ ` _ \ / _ \/ _` | |/ _` |
//    | | | | | (__| | |_| | (_| |  __/ | | | | | |  __/ (_| | | (_| |
//    |_|_| |_|\___|_|\__,_|\__,_|\___| |_| |_| |_|\___|\__,_|_|\__,_|
//
//      Simple, elegant and maintainable media queries in Sass
//                        v1.4.9
//
//                http://include-media.com
//
//         Authors: Eduardo Boucas (@eduardoboucas)
//                  Hugo Giraudel (@hugogiraudel)
//
//      This project is licensed under the terms of the MIT license


////
/// include-media library public configuration
/// @author Eduardo Boucas
/// @access public
////


///
/// Creates a list of global breakpoints
///
/// @example scss - Creates a single breakpoint with the label `phone`
///  $breakpoints: ('phone': 320px);
///
$breakpoints: (
  'small': 480px,
  'medium': 640px,
  'large': 1024px,
) !default;


///
/// Creates a list of static expressions or media types
///
/// @example scss - Creates a single media type (screen)
///  $media-expressions: ('screen': 'screen');
///
/// @example scss - Creates a static expression with logical disjunction (OR operator)
///  $media-expressions: (
///    'retina2x': '(-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi)'
///  );
///
$media-expressions: (
  'screen': 'screen',
  'print': 'print',
  'handheld': 'handheld',
  'landscape': '(orientation: landscape)',
  'portrait': '(orientation: portrait)',
  'retina2x': '(-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi), (min-resolution: 2dppx)',
  'retina3x': '(-webkit-min-device-pixel-ratio: 3), (min-resolution: 350dpi), (min-resolution: 3dppx)'
) !default;


///
/// Defines a number to be added or subtracted from each unit when declaring breakpoints with exclusive intervals
///
/// @example scss - Interval for pixels is defined as `1` by default
///  @include media('>128px') {}
///
///  /* Generates: */
///  @media (min-width: 129px) {}
///
/// @example scss - Interval for ems is defined as `0.01` by default
///  @include media('>20em') {}
///
///  /* Generates: */
///  @media (min-width: 20.01em) {}
///
/// @example scss - Interval for rems is defined as `0.1` by default, to be used with `font-size: 62.5%;`
///  @include media('>2.0rem') {}
///
///  /* Generates: */
///  @media (min-width: 2.1rem) {}
///
$unit-intervals: (
  'px': 1,
  'em': 0.01,
  'rem': 0.1,
  '': 0
) !default;

///
/// Defines whether support for media queries is available, useful for creating separate stylesheets
/// for browsers that don't support media queries.
///
/// @example scss - Disables support for media queries
///  $im-media-support: false;
///  @include media('>=tablet') {
///    .foo {
///      color: tomato;
///    }
///  }
///
///  /* Generates: */
///  .foo {
///    color: tomato;
///  }
///
$im-media-support: true !default;

///
/// Selects which breakpoint to emulate when support for media queries is disabled. Media queries that start at or
/// intercept the breakpoint will be displayed, any others will be ignored.
///
/// @example scss - This media query will show because it intercepts the static breakpoint
///  $im-media-support: false;
///  $im-no-media-breakpoint: 'desktop';
///  @include media('>=tablet') {
///    .foo {
///      color: tomato;
///    }
///  }
///
///  /* Generates: */
///  .foo {
///    color: tomato;
///  }
///
/// @example scss - This media query will NOT show because it does not intercept the desktop breakpoint
///  $im-media-support: false;
///  $im-no-media-breakpoint: 'tablet';
///  @include media('>=desktop') {
///    .foo {
///      color: tomato;
///    }
///  }
///
///  /* No output */
///
$im-no-media-breakpoint: 'desktop' !default;

///
/// Selects which media expressions are allowed in an expression for it to be used when media queries
/// are not supported.
///
/// @example scss - This media query will show because it intercepts the static breakpoint and contains only accepted media expressions
///  $im-media-support: false;
///  $im-no-media-breakpoint: 'desktop';
///  $im-no-media-expressions: ('screen');
///  @include media('>=tablet', 'screen') {
///    .foo {
///      color: tomato;
///    }
///  }
///
///   /* Generates: */
///   .foo {
///     color: tomato;
///   }
///
/// @example scss - This media query will NOT show because it intercepts the static breakpoint but contains a media expression that is not accepted
///  $im-media-support: false;
///  $im-no-media-breakpoint: 'desktop';
///  $im-no-media-expressions: ('screen');
///  @include media('>=tablet', 'retina2x') {
///    .foo {
///      color: tomato;
///    }
///  }
///
///  /* No output */
///
$im-no-media-expressions: ('screen', 'portrait', 'landscape') !default;

////
/// Cross-engine logging engine
/// @author Hugo Giraudel
/// @access private
////


///
/// Log a message either with `@error` if supported
/// else with `@warn`, using `feature-exists('at-error')`
/// to detect support.
///
/// @param {String} $message - Message to log
///
@function im-log($message) {
  @if feature-exists('at-error') {
    @error $message;
  } @else {
    @warn $message;
    $_: noop();
  }

  @return $message;
}


///
/// Wrapper mixin for the log function so it can be used with a more friendly
/// API than `@if im-log('..') {}` or `$_: im-log('..')`. Basically, use the function
/// within functions because it is not possible to include a mixin in a function
/// and use the mixin everywhere else because it's much more elegant.
///
/// @param {String} $message - Message to log
///
@mixin log($message) {
  @if im-log($message) {}
}


///
/// Function with no `@return` called next to `@warn` in Sass 3.3
/// to trigger a compiling error and stop the process.
///
@function noop() {}

///
/// Determines whether a list of conditions is intercepted by the static breakpoint.
///
/// @param {Arglist}   $conditions  - Media query conditions
///
/// @return {Boolean} - Returns true if the conditions are intercepted by the static breakpoint
///
@function im-intercepts-static-breakpoint($conditions...) {
  $no-media-breakpoint-value: map-get($breakpoints, $im-no-media-breakpoint);

  @if not $no-media-breakpoint-value {
    @if im-log('`#{$im-no-media-breakpoint}` is not a valid breakpoint.') {}
  }

  @each $condition in $conditions {
    @if not map-has-key($media-expressions, $condition) {
      $operator: get-expression-operator($condition);
      $prefix: get-expression-prefix($operator);
      $value: get-expression-value($condition, $operator);

      @if ($prefix == 'max' and $value <= $no-media-breakpoint-value) or
          ($prefix == 'min' and $value > $no-media-breakpoint-value) {
        @return false;
      }
    } @else if not index($im-no-media-expressions, $condition) {
      @return false;
    }
  }

  @return true;
}

////
/// Parsing engine
/// @author Hugo Giraudel
/// @access private
////


///
/// Get operator of an expression
///
/// @param {String} $expression - Expression to extract operator from
///
/// @return {String} - Any of `>=`, `>`, `<=`, `<`, `≥`, `≤`
///
@function get-expression-operator($expression) {
  @each $operator in ('>=', '>', '<=', '<', '≥', '≤') {
    @if str-index($expression, $operator) {
      @return $operator;
    }
  }

  // It is not possible to include a mixin inside a function, so we have to
  // rely on the `im-log(..)` function rather than the `log(..)` mixin. Because
  // functions cannot be called anywhere in Sass, we need to hack the call in
  // a dummy variable, such as `$_`. If anybody ever raise a scoping issue with
  // Sass 3.3, change this line in `@if im-log(..) {}` instead.
  $_: im-log('No operator found in `#{$expression}`.');
}


///
/// Get dimension of an expression, based on a found operator
///
/// @param {String} $expression - Expression to extract dimension from
/// @param {String} $operator - Operator from `$expression`
///
/// @return {String} - `width` or `height` (or potentially anything else)
///
@function get-expression-dimension($expression, $operator) {
  $operator-index: str-index($expression, $operator);
  $parsed-dimension: str-slice($expression, 0, $operator-index - 1);
  $dimension: 'width';

  @if str-length($parsed-dimension) > 0 {
    $dimension: $parsed-dimension;
  }

  @return $dimension;
}


///
/// Get dimension prefix based on an operator
///
/// @param {String} $operator - Operator
///
/// @return {String} - `min` or `max`
///
@function get-expression-prefix($operator) {
  @return if(index(('<', '<=', '≤'), $operator), 'max', 'min');
}


///
/// Get value of an expression, based on a found operator
///
/// @param {String} $expression - Expression to extract value from
/// @param {String} $operator - Operator from `$expression`
///
/// @return {Number} - A numeric value
///
@function get-expression-value($expression, $operator) {
  $operator-index: str-index($expression, $operator);
  $value: str-slice($expression, $operator-index + str-length($operator));

  @if map-has-key($breakpoints, $value) {
    $value: map-get($breakpoints, $value);
  } @else {
    $value: to-number($value);
  }

  $interval: map-get($unit-intervals, unit($value));

  @if not $interval {
    // It is not possible to include a mixin inside a function, so we have to
    // rely on the `im-log(..)` function rather than the `log(..)` mixin. Because
    // functions cannot be called anywhere in Sass, we need to hack the call in
    // a dummy variable, such as `$_`. If anybody ever raise a scoping issue with
    // Sass 3.3, change this line in `@if im-log(..) {}` instead.
    $_: im-log('Unknown unit `#{unit($value)}`.');
  }

  @if $operator == '>' {
    $value: $value + $interval;
  } @else if $operator == '<' {
    $value: $value - $interval;
  }

  @return $value;
}


///
/// Parse an expression to return a valid media-query expression
///
/// @param {String} $expression - Expression to parse
///
/// @return {String} - Valid media query
///
@function parse-expression($expression) {
  // If it is part of $media-expressions, it has no operator
  // then there is no need to go any further, just return the value
  @if map-has-key($media-expressions, $expression) {
    @return map-get($media-expressions, $expression);
  }

  $operator: get-expression-operator($expression);
  $dimension: get-expression-dimension($expression, $operator);
  $prefix: get-expression-prefix($operator);
  $value: get-expression-value($expression, $operator);

  @return '(#{$prefix}-#{$dimension}: #{$value})';
}

///
/// Slice `$list` between `$start` and `$end` indexes
///
/// @access private
///
/// @param {List} $list - List to slice
/// @param {Number} $start [1] - Start index
/// @param {Number} $end [length($list)] - End index
///
/// @return {List} Sliced list
///
@function slice($list, $start: 1, $end: length($list)) {
  @if length($list) < 1 or $start > $end {
    @return ();
  }

  $result: ();

  @for $i from $start through $end {
    $result: append($result, nth($list, $i));
  }

  @return $result;
}

////
/// String to number converter
/// @author Hugo Giraudel
/// @access private
////


///
/// Casts a string into a number
///
/// @param {String | Number} $value - Value to be parsed
///
/// @return {Number}
///
@function to-number($value) {
  @if type-of($value) == 'number' {
    @return $value;
  } @else if type-of($value) != 'string' {
    $_: im-log('Value for `to-number` should be a number or a string.');
  }

  $first-character: str-slice($value, 1, 1);
  $result: 0;
  $digits: 0;
  $minus: ($first-character == '-');
  $numbers: ('0': 0, '1': 1, '2': 2, '3': 3, '4': 4, '5': 5, '6': 6, '7': 7, '8': 8, '9': 9);

  // Remove +/- sign if present at first character
  @if ($first-character == '+' or $first-character == '-') {
    $value: str-slice($value, 2);
  }

  @for $i from 1 through str-length($value) {
    $character: str-slice($value, $i, $i);

    @if not (index(map-keys($numbers), $character) or $character == '.') {
      @return to-length(if($minus, -$result, $result), str-slice($value, $i))
    }

    @if $character == '.' {
      $digits: 1;
    } @else if $digits == 0 {
      $result: $result * 10 + map-get($numbers, $character);
    } @else {
      $digits: $digits * 10;
      $result: $result + map-get($numbers, $character) / $digits;
    }
  }

  @return if($minus, -$result, $result);
}


///
/// Add `$unit` to `$value`
///
/// @param {Number} $value - Value to add unit to
/// @param {String} $unit - String representation of the unit
///
/// @return {Number} - `$value` expressed in `$unit`
///
@function to-length($value, $unit) {
  $units: ('px': 1px, 'cm': 1cm, 'mm': 1mm, '%': 1%, 'ch': 1ch, 'pc': 1pc, 'in': 1in, 'em': 1em, 'rem': 1rem, 'pt': 1pt, 'ex': 1ex, 'vw': 1vw, 'vh': 1vh, 'vmin': 1vmin, 'vmax': 1vmax);

  @if not index(map-keys($units), $unit) {
    $_: im-log('Invalid unit `#{$unit}`.');
  }

  @return $value * map-get($units, $unit);
}

///
/// This mixin aims at redefining the configuration just for the scope of
/// the call. It is helpful when having a component needing an extended
/// configuration such as custom breakpoints (referred to as tweakpoints)
/// for instance.
///
/// @author Hugo Giraudel
///
/// @param {Map} $tweakpoints [()] - Map of tweakpoints to be merged with `$breakpoints`
/// @param {Map} $tweak-media-expressions [()] - Map of tweaked media expressions to be merged with `$media-expression`
///
/// @example scss - Extend the global breakpoints with a tweakpoint
///  @include media-context(('custom': 678px)) {
///    .foo {
///      @include media('>phone', '<=custom') {
///       // ...
///      }
///    }
///  }
///
/// @example scss - Extend the global media expressions with a custom one
///  @include media-context($tweak-media-expressions: ('all': 'all')) {
///    .foo {
///      @include media('all', '>phone') {
///       // ...
///      }
///    }
///  }
///
/// @example scss - Extend both configuration maps
///  @include media-context(('custom': 678px), ('all': 'all')) {
///    .foo {
///      @include media('all', '>phone', '<=custom') {
///       // ...
///      }
///    }
///  }
///
@mixin media-context($tweakpoints: (), $tweak-media-expressions: ()) {
  // Save global configuration
  $global-breakpoints: $breakpoints;
  $global-media-expressions: $media-expressions;

  // Update global configuration
  $breakpoints: map-merge($breakpoints, $tweakpoints) !global;
  $media-expressions: map-merge($media-expressions, $tweak-media-expressions) !global;

  @content;

  // Restore global configuration
  $breakpoints: $global-breakpoints !global;
  $media-expressions: $global-media-expressions !global;
}

////
/// include-media public exposed API
/// @author Eduardo Boucas
/// @access public
////


///
/// Generates a media query based on a list of conditions
///
/// @param {Arglist}   $conditions  - Media query conditions
///
/// @example scss - With a single set breakpoint
///  @include media('>phone') { }
///
/// @example scss - With two set breakpoints
///  @include media('>phone', '<=tablet') { }
///
/// @example scss - With custom values
///  @include media('>=358px', '<850px') { }
///
/// @example scss - With set breakpoints with custom values
///  @include media('>desktop', '<=1350px') { }
///
/// @example scss - With a static expression
///  @include media('retina2x') { }
///
/// @example scss - Mixing everything
///  @include media('>=350px', '<tablet', 'retina3x') { }
///
@mixin media($conditions...) {
  @if ($im-media-support and length($conditions) == 0) or
      (not $im-media-support and im-intercepts-static-breakpoint($conditions...)) {
    @content;
  } @else if ($im-media-support and length($conditions) > 0) {
    @media #{unquote(parse-expression(nth($conditions, 1)))} {
      // Recursive call
      @include media(slice($conditions, 2)...) {
        @content;
      }
    }
  }
}
````

## File: public/demos/atividade-landingpage/src/scss/abstracts/_mixins.scss
````scss
// Font-size + Line-height + Kerning
// Usage: @include font-size(1, mobile)
// Add more true/false args to control what to output: font-size, line-height, kerning
@mixin font-size($size, $elem, $font-size: true, $line-height: false, $kerning: false, $adjust-font-size: 0) {
	@if not map-has-key(map-get($font__scale, $elem), $size) {
		@warn "'#{$size}' key does not exist in array!";
	}
	@if ( $font-size != false ) {
		font-size: get-font-size($size, $elem) + $adjust-font-size;
	}
	@if ( $line-height == true ) {
		line-height: get-line-height($size, $elem);
	}
	@if ( $kerning == true ) {
		letter-spacing: get-kerning($size, $elem);
	}
}

// Font Family
@mixin font-family($elem) {
	font-family: unquote(get-font-family($elem));
}

// Font Weight
@mixin font-weight($elem) {
	font-weight: get-font-weight($elem);
}

// Anchor aspect
@mixin anchor-aspect($type: 'main') {
	@if ($type == 'main') { // Base
		color: inherit;
		text-decoration: underline;

		&:hover,
		&:active {
			outline: 0;
			text-decoration: none;
		}
	} @else if ($type == 'header') {
		color: color(typography, 2);
		text-transform: uppercase;
		text-decoration: none;

		&:hover,
		&:active {
			color: color(typography, 1);
		}
	} @else if ($type == 'footer') {
		color: color(typography, 2);
		text-decoration: none;

		&:hover,
		&:active {
			color: color(typography, 1);
			text-decoration: underline;
		}
	}
}

@mixin shadow {
	box-shadow: 0 16px 48px rgba(color(bg, 1), .5);
}

@mixin divider-mix {
	display: block;
	height: 1px;
	background: rgba(color(bg, 3), .5);
}

@mixin divider($type: false) {
	@if ( $type == 'before' ) {
		position: relative;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			@include divider-mix;
		}
	} @else if ($type == 'after') {
		position: relative;

		&::after {
			content: '';
			position: absolute;
			bottom: 0;
			left: 0;
			width: 100%;
			@include divider-mix;
		}
	} @else {
		@include divider-mix;
	}
}
````

## File: public/demos/atividade-landingpage/src/scss/abstracts/_variables.scss
````scss
// --------------------------------------------
// Colors -------------------------------------
// Usage example: color(primary, main)
// --------------------------------------------
$color: (
	typography: (
		1: #FFFFFF,
		2: #768696,
		3: #9CACBC
	),
	bg: (
		1: #141516,
		2: #222424,
		3: #454C4C
	),
	primary: (
		1: #4353FF,
		2: #5D6AFF,
		3: #1024FF
 	),
	secondary: (
		1: #43F1FF,
		2: #76F5FF,
		3: #10EDFF
	)
);

// --------------------------------------------
// Typography ---------------------------------
// --------------------------------------------
$font__family: (
	base: '"Heebo", sans-serif', // font-family(base)
	heading: '"Titillium Web", sans-serif', // font-family(heading)
	code: 'Monaco, Consolas, "Andale Mono", "DejaVu Sans Mono", monospace', // font-family(code)
	pre: '"Courier 10 Pitch", Courier, monospace' // font-family(pre)
);

$font__sizes: (
	alpha:   ( 48px, 58px, 0px ), // font-size, line-height, kerning (use '0' if don't want to output any kerning)
	beta:    ( 40px, 50px, -0.2px ),
	gamma:   ( 32px, 42px, -0.1px ),
	delta:   ( 24px, 34px, -0.1px ),
	epsilon: ( 20px, 32px, -0.1px ),
	zeta:    ( 18px, 30px, -0.1px ),
	eta:     ( 16px, 30px, -0.1px ),
	theta:   ( 14px, 20px, 0px )
);

$font__scale: (
	desktop: (                             // i.e. $breakpoint__m + $breakpoint__l (600 - 1024)
		1: map-get($font__sizes, alpha),   // H1
		2: map-get($font__sizes, beta),    // H2
		3: map-get($font__sizes, gamma),   // H3
		4: map-get($font__sizes, epsilon), // H4, H5, H6
		5: map-get($font__sizes, epsilon), // Body
		6: map-get($font__sizes, zeta),    // Text small
		7: map-get($font__sizes, eta),     // Text smaller (e.g. forms, buttons)
		8: map-get($font__sizes, theta)	   // Footer links
	),
	mobile: (                              // i.e. $breakpoint__xs + $breakpoint__s (up to 600)
		1: map-get($font__sizes, beta),    // H1
		2: map-get($font__sizes, gamma),   // H2
		3: map-get($font__sizes, delta),   // H3
		4: map-get($font__sizes, epsilon), // H4, H5, H6
		5: map-get($font__sizes, epsilon), // Body
		6: map-get($font__sizes, zeta),    // Text small
		7: map-get($font__sizes, eta),     // Text smaller (e.g. forms, buttons)
		8: map-get($font__sizes, theta)	   // Footer links
	)
);

$font__weight: (
	regular: 400, 	// font__weight(regular)
	medium: 500,	// font__weight(medium)
	semibold: 600,	// font__weight(semibold)
	bold: 700		// font__weight(bold)
);

// --------------------------------------------
// Structure ----------------------------------
// --------------------------------------------
$content__padding: (
	mobile: 16px,
	desktop:  24px
);
$container__width: 1080px;
$container__width-sm: 800px;
````

## File: public/demos/atividade-landingpage/src/scss/base/_base.scss
````scss
html {
	box-sizing: border-box;
}

*,
*:before,
*:after { /* Inherit box-sizing to make it easier to change the property for components that leverage other behavior; see http://css-tricks.com/inheriting-box-sizing-probably-slightly-better-best-practice/ */
	box-sizing: inherit;
}

body {
	background: color(bg, 1); /* Fallback for when there is no custom background color defined. */
	-moz-osx-font-smoothing: grayscale;
	-webkit-font-smoothing: antialiased;
}

hr {
	border: 0;
	@include divider();
	margin-top: 24px;
	margin-bottom: 24px;
}

ul, ol {
	margin-top: 0;
	margin-bottom: 24px;
	padding-left: 24px;
}

ul {
	list-style: disc;
}

ol {
	list-style: decimal;
}

li > ul,
li > ol {
	margin-bottom: 0;
}

dl {
	margin-top: 0;
	margin-bottom: 24px;
}

dt {
	@include font-weight(bold);
}

dd {
	margin-left: 24px;
	margin-bottom: 24px;
}

img {
	height: auto; /* Make sure images are scaled correctly. */
	max-width: 100%; /* Adhere to container width. */
	vertical-align: middle;
}

figure {
	margin: 24px 0; /* Extra wide images within figure tags don't overflow the content area. */
}

figcaption {
	@include font-size(7, mobile, true, true);
	padding: 8px 0;
}

img,
svg {
	display: block;
}

table {
	border-collapse: collapse;
	margin-bottom: 24px;
	width: 100%;
}

tr {
	border-bottom: 1px solid color(bg, 3);
}

th {
	text-align: left;
}

th,
td {
	padding: 10px 16px;

	&:first-child {
		padding-left: 0;
	}

	&:last-child {
		padding-right: 0;
	}
}
````

## File: public/demos/atividade-landingpage/src/scss/base/_helpers.scss
````scss
.container,
.container-sm {
	width: 100%;
	margin: 0 auto;
	padding-left: get-content-padding(mobile);
	padding-right: get-content-padding(mobile);

	@include media( '>small' ) {
		padding-left: get-content-padding(desktop);
		padding-right: get-content-padding(desktop);
	}
}

.container {
	max-width: $container__width + ( get-content-padding(desktop) * 2 );
}

.container-sm {
	max-width: $container__width-sm + ( get-content-padding(desktop) * 2 );
}

.container {

    .container-sm {
		max-width: $container__width-sm;
        padding-left: 0;
        padding-right: 0;
    }
}

/* Text meant only for screen readers. */
.screen-reader-text {
	clip: rect(1px, 1px, 1px, 1px);
	position: absolute !important;
	height: 1px;
	width: 1px;
	overflow: hidden;
	word-wrap: normal !important; /* Many screen reader and browser combinations announce broken words as they would appear visually. */

	&:focus {
		box-shadow: 0 0 2px 2px rgba(0, 0, 0, 0.6);
		clip: auto !important;
		display: block;
		@include font-size(7, mobile, true, false, true);
	    @if ( get-font-size(7, desktop) != get-font-size(7, mobile) ) {
	        @include media( '>medium' ) {
	            @include font-size(7, desktop, true, false, true);
	        }
	    }
	    @include font-weight(medium);
	    line-height: 16px;
	    text-decoration: none;
	    background-color: color(bg, 1);
	    color: color(primary, 1) !important;
	    border: none;
		height: auto;
		left: 8px;
		padding: 16px 36px;
		top: 8px;
		width: auto;
		z-index: 100000;
	}
}

.list-reset {
	list-style: none;
	padding: 0;
}

.text-left {
  text-align: left;
}

.text-center {
  text-align: center;
}

.text-right {
  text-align: right;
}

.text-primary {
    color: color(primary, 1);
}

.text-secondary {
    color: color(secondary, 1);
}

.has-top-divider {
    @include divider(before);
}

.has-bottom-divider {
    @include divider(after);
}

.m-0 {
	margin: 0;
}

.mt-0 {
	margin-top: 0;
}

.mr-0 {
	margin-right: 0;
}

.mb-0 {
	margin-bottom: 0;
}

.ml-0 {
	margin-left: 0;
}

.m-8 {
	margin: 8px;
}

.mt-8 {
	margin-top: 8px;
}

.mr-8 {
	margin-right: 8px;
}

.mb-8 {
	margin-bottom: 8px;
}

.ml-8 {
	margin-left: 8px;
}

.m-16 {
	margin: 16px;
}

.mt-16 {
	margin-top: 16px;
}

.mr-16 {
	margin-right: 16px;
}

.mb-16 {
	margin-bottom: 16px;
}

.ml-16 {
	margin-left: 16px;
}

.m-24 {
	margin: 24px;
}

.mt-24 {
	margin-top: 24px;
}

.mr-24 {
	margin-right: 24px;
}

.mb-24 {
	margin-bottom: 24px;
}

.ml-24 {
	margin-left: 24px;
}

.m-32 {
	margin: 32px;
}

.mt-32 {
	margin-top: 32px;
}

.mr-32 {
	margin-right: 32px;
}

.mb-32 {
	margin-bottom: 32px;
}

.ml-32 {
	margin-left: 32px;
}

.m-40 {
	margin: 40px;
}

.mt-40 {
	margin-top: 40px;
}

.mr-40 {
	margin-right: 40px;
}

.mb-40 {
	margin-bottom: 40px;
}

.ml-40 {
	margin-left: 40px;
}

.m-48 {
	margin: 48px;
}

.mt-48 {
	margin-top: 48px;
}

.mr-48 {
	margin-right: 48px;
}

.mb-48 {
	margin-bottom: 48px;
}

.ml-48 {
	margin-left: 48px;
}

.m-56 {
	margin: 56px;
}

.mt-56 {
	margin-top: 56px;
}

.mr-56 {
	margin-right: 56px;
}

.mb-56 {
	margin-bottom: 56px;
}

.ml-56 {
	margin-left: 56px;
}

.m-64 {
	margin: 64px;
}

.mt-64 {
	margin-top: 64px;
}

.mr-64 {
	margin-right: 64px;
}

.mb-64 {
	margin-bottom: 64px;
}

.ml-64 {
	margin-left: 64px;
}

.p-0 {
	padding: 0;
}

.pt-0 {
	padding-top: 0;
}

.pr-0 {
	padding-right: 0;
}

.pb-0 {
	padding-bottom: 0;
}

.pl-0 {
	padding-left: 0;
}

.p-8 {
	padding: 8px;
}

.pt-8 {
	padding-top: 8px;
}

.pr-8 {
	padding-right: 8px;
}

.pb-8 {
	padding-bottom: 8px;
}

.pl-8 {
	padding-left: 8px;
}

.p-16 {
	padding: 16px;
}

.pt-16 {
	padding-top: 16px;
}

.pr-16 {
	padding-right: 16px;
}

.pb-16 {
	padding-bottom: 16px;
}

.pl-16 {
	padding-left: 16px;
}

.p-24 {
	padding: 24px;
}

.pt-24 {
	padding-top: 24px;
}

.pr-24 {
	padding-right: 24px;
}

.pb-24 {
	padding-bottom: 24px;
}

.pl-24 {
	padding-left: 24px;
}

.p-32 {
	padding: 32px;
}

.pt-32 {
	padding-top: 32px;
}

.pr-32 {
	padding-right: 32px;
}

.pb-32 {
	padding-bottom: 32px;
}

.pl-32 {
	padding-left: 32px;
}

.p-40 {
	padding: 40px;
}

.pt-40 {
	padding-top: 40px;
}

.pr-40 {
	padding-right: 40px;
}

.pb-40 {
	padding-bottom: 40px;
}

.pl-40 {
	padding-left: 40px;
}

.p-48 {
	padding: 48px;
}

.pt-48 {
	padding-top: 48px;
}

.pr-48 {
	padding-right: 48px;
}

.pb-48 {
	padding-bottom: 48px;
}

.pl-48 {
	padding-left: 48px;
}

.p-56 {
	padding: 56px;
}

.pt-56 {
	padding-top: 56px;
}

.pr-56 {
	padding-right: 56px;
}

.pb-56 {
	padding-bottom: 56px;
}

.pl-56 {
	padding-left: 56px;
}

.p-64 {
	padding: 64px;
}

.pt-64 {
	padding-top: 64px;
}

.pr-64 {
	padding-right: 64px;
}

.pb-64 {
	padding-bottom: 64px;
}

.pl-64 {
	padding-left: 64px;
}

/* Reveal animations */
.sr {

	.has-animations {

		.is-revealing {
			visibility: hidden;
		}
	}
}
````

## File: public/demos/atividade-landingpage/src/scss/base/_typography.scss
````scss
html {
	@include font-size(5, mobile, true, true);
	@if ( get-font-size(5, desktop) != get-font-size(5, mobile) ) {
		@include media( '>medium' ) {
			@include font-size(5, desktop, true, true, true);
		}
	}
}

body {
	color: color(typography, 2);
	font-size: 1rem;
}

body,
button,
input,
select,
textarea {
	@include font-family(base);
}

a {
	@include anchor-aspect(main);
}

h1, h2, h3, h4, h5, h6,
.h1, .h2, .h3, .h4, .h5, .h6 {
	clear: both;
	color: color(typography, 1);
	@if ( get-font-family(heading) != get-font-family(base) ) {
		@include font-family(heading);
	}
	@include font-weight(semibold);
}

h1,
.h1 {
	@include font-size(1, mobile, true, true, true);
	@if ( get-font-size(1, desktop) != get-font-size(1, mobile) ) {
		@include media( '>medium' ) {
			@include font-size(1, desktop, true, true, true);
		}
	}
}

h2,
.h2 {
	@include font-size(2, mobile, true, true, true);
	@if ( get-font-size(2, desktop) != get-font-size(2, mobile) ) {
		@include media( '>medium' ) {
			@include font-size(2, desktop, true, true, true);
		}
	}
}

h3,
.h3,
blockquote {
	@include font-size(3, mobile, true, true, true);
	@if ( get-font-size(3, desktop) != get-font-size(3, mobile) ) {
		@include media( '>medium' ) {
			@include font-size(3, desktop, true, true, true);
		}
	}
}

h4,
h5,
h6,
.h4,
.h5,
.h6 {
	@include font-size(4, mobile, true, true, true);
	@if ( get-font-size(4, desktop) != get-font-size(4, mobile) ) {
		@include media( '>medium' ) {
			@include font-size(4, desktop, true, true, true);
		}
	}
}

@include media( '<=medium' ) {

	.h1-mobile {
		@include font-size(1, mobile, true, true, true);
	}

	.h2-mobile {
		@include font-size(2, mobile, true, true, true);
	}

	.h3-mobile {
		@include font-size(3, mobile, true, true, true);
	}

	.h4-mobile,
	.h5-mobile,
	.h6-mobile {
		@include font-size(4, mobile, true, true, true);
	}
}

.text-light {
	color: color(typography, 2i);

	a {
		color: color(typography, 2i);
	}
}

.text-light {

	h1, h2, h3, h4, h5, h6,
	.h1, .h2, .h3, .h4, .h5, .h6 {
		color: color(typography, 1) !important;
	}
}

.text-sm {
	@include font-size(6, mobile, true, true, true);
	@if ( get-font-size(6, desktop) != get-font-size(6, mobile) ) {
		@include media( '>medium' ) {
			@include font-size(6, desktop, true, true, true);
		}
	}
}

.text-xs {
	@include font-size(7, mobile, true, true, true);
	@if ( get-font-size(7, desktop) != get-font-size(7, mobile) ) {
		@include media( '>medium' ) {
			@include font-size(7, desktop, true, true, true);
		}
	}
}

h1, h2,
.h1, .h2 {
	margin-top: 48px;
	margin-bottom: 16px;
}

h3,
.h3 {
	margin-top: 36px;
	margin-bottom: 12px;
}

h4, h5, h6,
.h4, .h5, .h6 {
	margin-top: 24px;
	margin-bottom: 4px;
}

p {
	margin-top: 0;
	margin-bottom: 24px;
}

dfn, cite, em, i {
	font-style: italic;
}

blockquote {
	color: color(typography, 3);
	font-style: italic;
	margin-top: 24px;
	margin-bottom: 24px;
	margin-left: 24px;

	&::before {
		content: "\201C";
	}

	&::after {
		content: "\201D";
	}

	p {
		display: inline;
	}
}

address {
	color: color(typography, 2);
	border-width: 1px 0;
	border-style: solid;
	border-color: color(bg, 3);
	padding: 24px 0;
	margin: 0 0 24px;
}

pre,
pre h1,
pre h2,
pre h3,
pre h4,
pre h5,
pre h6,
pre .h1,
pre .h2,
pre .h3,
pre .h4,
pre .h5,
pre .h6  {
	@include font-family(pre);
}

pre, code, kbd, tt, var {
	background: color(bg, 2);
}

pre {
	@include font-size(7, mobile, true, true);
	margin-bottom: 1.6em;
	max-width: 100%;
	overflow: auto;
	padding: 24px;
	margin-top: 24px;
	margin-bottom: 24px;
}

code, kbd, tt, var {
	@include font-family(code);
	@include font-size(7, mobile, true);
	padding: 2px 4px;
}

abbr, acronym {
	cursor: help;
}

mark, ins {
	text-decoration: none;
}

small {
	@include font-size(6, mobile, true, true, true);
}

b,
strong {
	@include font-weight(bold);
}

button,
input,
select,
textarea,
label {
	@include font-size(5, mobile, true, true);
}
````

## File: public/demos/atividade-landingpage/src/scss/components/_buttons.scss
````scss
.button {
    display: inline-flex;
    @include font-size(7, mobile, true, false, true);
    @if ( get-font-size(7, desktop) != get-font-size(7, mobile) ) {
        @include media( '>medium' ) {
            @include font-size(7, desktop, true, false, true);
        }
    }
    @include font-weight(medium);
    line-height: 16px;
    text-decoration: none !important;
    background-color: color(bg, 1);
    color: color(primary, 1) !important;
    border: none;
    cursor: pointer;
    justify-content: center;
    padding: 16px 36px;
	height: 48px;
    text-align: center;
    white-space: nowrap;

    &:active {
        outline: 0;
    }
}

.button-shadow {
    position: relative;

    &::before {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        box-shadow: 0 8px 48px rgba(color(primary, 1), .48);
        transition: box-shadow .15s ease;
    }

    &:hover {

        &::before {
            box-shadow: 0 8px 48px rgba(color(primary, 1), .6);
        }
    }
}

.button-sm {
    padding: 8px 24px;
	height: 32px;

    &.button-shadow {

        &::before {
            box-shadow: 0 4px 32px rgba(color(primary, 1), .48);
        }

        &:hover {

            &::before {
                box-shadow: 0 4px 32px rgba(color(primary, 1), .6);
            }
        }
    }
}

.button-primary {
    color: color(typography, 1) !important;
    transition: background .15s ease;
}

.button-primary {
    background: mix(color(primary, 1), color(primary, 2));
    background: linear-gradient(65deg, color(primary, 1) 0, color(primary, 2) 100%);

    &:hover {
        background: lighten(mix(color(primary, 1), color(primary, 2)), 1%);
        background: linear-gradient(65deg, lighten(color(primary, 1), 1%) 0, lighten(color(primary, 2), 1%) 100%);
    }
}

.button-block {
    display: flex;
}
````

## File: public/demos/atividade-landingpage/src/scss/components/_forms.scss
````scss
.input,
.textarea {
    background-color: color(typography, 1);
    border-width: 1px;
    border-style: solid;
    border-color: color(bg, 3);
    color: color(typography, 2);
    max-width: 100%;
    width: 100%;

    &::placeholder {
        color: color(typography, 3);
    }

    &::-ms-input-placeholder {
        color: color(typography, 3);
    }

    &:-ms-input-placeholder {
        color: color(typography, 3);
    }

    &:hover {
        border-color: darken(color(bg, 3), 5%);
    }

    &:active,
    &:focus {
        outline: none;
        border-color: color(primary, 1);
    }

    &[disabled] {
        cursor: not-allowed;
        background-color: color(bg, 2);
        border-color: color(bg, 2);
    }
}

.input {
    -moz-appearance: none;
    -webkit-appearance: none;
    @include font-size(7, mobile, true, false, true);
    @if ( get-font-size(7, desktop) != get-font-size(7, mobile) ) {
        @include media( '>medium' ) {
            @include font-size(7, desktop, true, false, true);
        }
    }
    line-height: 20px;
    padding: 13px 16px;
	height: 48px;
    box-shadow: none;

    .inline-input {
        display: inline;
        width: auto;
    }
}

.textarea {
    display: block;
    min-width: 100%;
    resize: vertical;

    .inline-textarea {
        display: inline;
        width: auto;
    }
}

.field-grouped {

    > .control {

        &:not(:last-child) {
            margin-bottom: 8px;
        }
    }
}

@include media( '>medium' ) {

    .field-grouped {
        display: flex;

        > .control {
            flex-shrink: 0;

            &.control-expanded {
                flex-grow: 1;
                flex-shrink: 1;
            }

            &:not(:last-child) {
                margin-bottom: 0;
                margin-right: 8px;
            }
        }
    }
}
````

## File: public/demos/atividade-landingpage/src/scss/layout/_features.scss
````scss
.feature {
	padding-top: 16px;
	padding-bottom: 16px;
}

.features-wrap {

    &:first-child {
        margin-top: -16px;
    }

    &:last-child {
        margin-bottom: -16px;
    }
}

.features-inner {
	max-width: 400px;
}

.feature-header {
	display: flex;
	align-items: center;
}

@include media( '>medium' ) {

	.feature {
		padding-top: 24px;
		padding-bottom: 24px;
	}

	.features-wrap {

	    &:first-child {
	        margin-top: -24px;
	    }

	    &:last-child {
	        margin-bottom: -24px;
	    }
	}
}
````

## File: public/demos/atividade-landingpage/src/scss/layout/_footer.scss
````scss
.site-footer {
	position: relative;
    @include font-size(8, mobile, true, true, true);
    @if ( get-font-size(8, desktop) != get-font-size(8, mobile) ) {
        @include media( '>medium' ) {
            @include font-size(8, desktop, true, true, true);
        }
    }

    a {
        @include anchor-aspect(footer);
    }
}

.footer-bg,
.footer-dots {
	display: none;
}

.site-footer-inner {
    position: relative; /* To display all elements above the background color */
    display: flex;
    flex-wrap: wrap;
	align-items: center;
    padding-top: 32px;
    padding-bottom: 32px;
}

.footer-social-links,
.footer-copyright {
    flex: none;
    width: 100%;
    display: inline-flex;
    justify-content: center;
}

.footer-copyright {
	margin-bottom: 24px;
}

.footer-social-links {
	margin-bottom: 0;

    li {
		display: inline-flex;

        + li {
            margin-left: 16px;
        }

		a {
			padding: 8px;
		}
    }
}

@include media( '>medium' ) {

    .site-footer {

        &::before {
            height: 202px;
        }
    }

	.footer-bg,
	.footer-dots {
		display: block;
		position: absolute;
	}

	.footer-bg {
		bottom: 0;
		right: 0;
	}

	.footer-dots {
		bottom: 124px;
		right: 127px;
	}

    .site-footer-inner {
        justify-content: space-between;
    }

    .footer-social-links,
    .footer-copyright {
        flex: 50%;
    }

    .footer-copyright {
		margin-bottom: 0;
        justify-content: flex-start;
    }

    .footer-social-links {
        justify-content: flex-end;
    }
}
````

## File: public/demos/atividade-landingpage/src/scss/layout/_header.scss
````scss
.site-header {
    position: relative;
    padding: 24px 0;
}

.site-header-inner {
    position: relative; /* To display all elements above the background color */
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.header-links {
    display: inline-flex;

    li {
        display: inline-flex;
    }

    a:not(.button) {
        @include font-size(7, mobile, true, true, true);
        @if ( get-font-size(7, desktop) != get-font-size(7, mobile) ) {
            @include media( '>medium' ) {
                @include font-size(7, desktop, true, true, true);
            }
        }
        @include font-weight(bold);
        @include anchor-aspect(header);
        line-height: 16px;
        padding: 8px 24px;
    }
}
````

## File: public/demos/atividade-landingpage/src/scss/layout/_hero.scss
````scss
.hero {
    padding-top: 48px;
}

.hero-paragraph {
    margin-bottom: 32px;
}

.hero-illustration {
	display: none;
	position: relative;
}

.hero-bg,
.hero-square,
.hero-dots,
.hero-line {
	position: absolute;
	transform-origin: 50% 50%;
}

.hero-bg {
	top: -160px;
	left: 28px;
}

.hero-square-1 {
	top: -270px;
	left: 150px;
}

.hero-square-2 {
	top: -42px;
	left: 600px;
}

.hero-square-3 {
	top: 46px;
	left: 74px;
}

.hero-square-4 {
	top: 0;
	left: 250px;
}

.hero-square-5 {
	top: 108px;
	left: 633px;
}

.hero-square-6 {
	top: 140px;
	left: 185px;
}

.hero-square-7 {
	top: 336px;
	left: 600px;
}

.hero-square-8 {
	top: 350px;
	left: 193px;
}

.hero-dots-1 {
	top: -107px;
	left: 397px;
}

.hero-dots-2 {
	top: 65px;
	left: 202px;
}

.hero-dots-3 {
	top: 396px;
	left: 53px;
}

.hero-line-1 {
	top: 318px;
	left: 229px;
}

@include media( '>medium' ) {

    .hero {
        padding-top: 80px;
    }

	.hero-inner {
		/* Split hero in two parts */
		display: flex;
	}

	.hero-copy {
		padding-right: 48px;
		min-width: 512px;
		width: 512px;
	}

	.hero-illustration {
		display: block;
		width: 528px;
	}
}

@include media( '<=medium' ) {

	.hero-form {
		margin: 0 auto;
	}
}
````

## File: public/demos/atividade-landingpage/src/scss/layout/_main.scss
````scss
.is-boxed {
    background: lighten(color(bg, 1), 4%);
}

.body-wrap {
    background: color(bg, 1);
    overflow: hidden;
    /* Sticky footer */
    display: flex;
    flex-direction: column;
    min-height: 100vh;
}

.boxed-container {
    max-width: 1440px;
    margin: 0 auto;
    @include shadow;
}

main {
    flex: 1 0 auto;
}

.section-inner {
    position: relative; /* To always display inner elements above pseudo decorative stuff */
    padding-top: 64px;
    padding-bottom: 64px;
}

@include media( '>medium' ) {

    .section-inner {
        padding-top: 88px;
        padding-bottom: 88px;
    }
}
````

## File: public/demos/atividade-landingpage/src/scss/_normalize.scss
````scss
html {
  line-height: 1.15;
  -ms-text-size-adjust: 100%;
  -webkit-text-size-adjust: 100%;
}

body {
  margin: 0;
}

article,
aside,
footer,
header,
nav,
section {
  display: block;
}

h1 {
  font-size: 2em;
  margin: 0.67em 0;
}

figcaption,
figure,
main {
  display: block;
}

figure {
  margin: 1em 40px;
}

hr {
  box-sizing: content-box;
  height: 0;
  overflow: visible;
}

pre {
  font-family: monospace, monospace;
  font-size: 1em;
}

a {
  background-color: transparent;
  -webkit-text-decoration-skip: objects;
}

abbr[title] {
  border-bottom: none;
  text-decoration: underline;
  text-decoration: underline dotted;
}

b,
strong {
  font-weight: inherit;
}

b,
strong {
  font-weight: bolder;
}

code,
kbd,
samp {
  font-family: monospace, monospace;
  font-size: 1em;
}

dfn {
  font-style: italic;
}

mark {
  background-color: #ff0;
  color: #000;
}

small {
  font-size: 80%;
}

sub,
sup {
  font-size: 75%;
  line-height: 0;
  position: relative;
  vertical-align: baseline;
}

sub {
  bottom: -0.25em;
}

sup {
  top: -0.5em;
}

audio,
video {
  display: inline-block;
}

audio:not([controls]) {
  display: none;
  height: 0;
}

img {
  border-style: none;
}

svg:not(:root) {
  overflow: hidden;
}

button,
input,
optgroup,
select,
textarea {
  font-family: sans-serif;
  font-size: 100%;
  line-height: 1.15;
  margin: 0;
}

button,
input {
  overflow: visible;
}

button,
select {
  text-transform: none;
}

button,
html [type="button"],
[type="reset"],
[type="submit"] {
  -webkit-appearance: button;
}

button::-moz-focus-inner,
[type="button"]::-moz-focus-inner,
[type="reset"]::-moz-focus-inner,
[type="submit"]::-moz-focus-inner {
  border-style: none;
  padding: 0;
}

button:-moz-focusring,
[type="button"]:-moz-focusring,
[type="reset"]:-moz-focusring,
[type="submit"]:-moz-focusring {
  outline: 1px dotted ButtonText;
}

fieldset {
  padding: 0.35em 0.75em 0.625em;
}

legend {
  box-sizing: border-box;
  color: inherit;
  display: table;
  max-width: 100%;
  padding: 0;
  white-space: normal;
}

progress {
  display: inline-block;
  vertical-align: baseline;
}

textarea {
  overflow: auto;
}

[type="checkbox"],
[type="radio"] {
  box-sizing: border-box;
  padding: 0;
}

[type="number"]::-webkit-inner-spin-button,
[type="number"]::-webkit-outer-spin-button {
  height: auto;
}

[type="search"] {
  -webkit-appearance: textfield;
  outline-offset: -2px;
}

[type="search"]::-webkit-search-cancel-button,
[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
}

::-webkit-file-upload-button {
  -webkit-appearance: button;
  font: inherit;
}

details,
menu {
  display: block;
}

summary {
  display: list-item;
}

canvas {
  display: inline-block;
}

template {
  display: none;
}

[hidden] {
  display: none;
}
````

## File: public/demos/atividade-landingpage/src/scss/style.scss
````scss
/*--------------------------------------------------------------
# Variables, functions and mixins
--------------------------------------------------------------*/
@import "abstracts/variables",
        "abstracts/functions",
        "abstracts/mixins",
        'abstracts/include-media';

/*--------------------------------------------------------------
1.0 Normalize
	* normalize.css v7.0.0 | MIT License
	* github.com/necolas/normalize.css
--------------------------------------------------------------*/
@import "normalize";

/*--------------------------------------------------------------
# Base
--------------------------------------------------------------*/
@import "base/base";

/*--------------------------------------------------------------
# Typography
--------------------------------------------------------------*/
@import "base/typography";

/*--------------------------------------------------------------
# Helpers
--------------------------------------------------------------*/
@import "base/helpers";

/*--------------------------------------------------------------
# Forms
--------------------------------------------------------------*/
@import "components/forms";

/*--------------------------------------------------------------
# Buttons
--------------------------------------------------------------*/
@import "components/buttons";

/*--------------------------------------------------------------
# Header
--------------------------------------------------------------*/
@import "layout/header";

/*--------------------------------------------------------------
# Hero
--------------------------------------------------------------*/
@import "layout/hero";

/*--------------------------------------------------------------
# Features
--------------------------------------------------------------*/
@import "layout/features";

/*--------------------------------------------------------------
# Site content
--------------------------------------------------------------*/
@import "layout/main";

/*--------------------------------------------------------------
# Footer
--------------------------------------------------------------*/
@import "layout/footer";
````

## File: public/demos/atividade-landingpage/.gitignore
````
# Created by https://www.gitignore.io/api/node,sublimetext,windows,macos,sass

### macOS ###
# General
.DS_Store
.AppleDouble
.LSOverride

# Icon must end with two \r
Icon

# Thumbnails
._*

# Files that might appear in the root of a volume
.DocumentRevisions-V100
.fseventsd
.Spotlight-V100
.TemporaryItems
.Trashes
.VolumeIcon.icns
.com.apple.timemachine.donotpresent

# Directories potentially created on remote AFP share
.AppleDB
.AppleDesktop
Network Trash Folder
Temporary Items
.apdisk

### Node ###
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Runtime data
pids
*.pid
*.seed
*.pid.lock

# Directory for instrumented libs generated by jscoverage/JSCover
lib-cov

# Coverage directory used by tools like istanbul
coverage

# nyc test coverage
.nyc_output

# Grunt intermediate storage (http://gruntjs.com/creating-plugins#storing-task-files)
.grunt

# Bower dependency directory (https://bower.io/)
bower_components

# node-waf configuration
.lock-wscript

# Compiled binary addons (https://nodejs.org/api/addons.html)
build/Release

# Dependency directories
node_modules/
jspm_packages/

# TypeScript v1 declaration files
typings/

# Optional npm cache directory
.npm

# Optional eslint cache
.eslintcache

# Optional REPL history
.node_repl_history

# Output of 'npm pack'
*.tgz

# Yarn Integrity file
.yarn-integrity

# dotenv environment variables file
.env

# parcel-bundler cache (https://parceljs.org/)
.cache

# next.js build output
.next

# nuxt.js build output
.nuxt

# vuepress build output
.vuepress/dist

# Serverless directories
.serverless

### Sass ###
.sass-cache/
*.css.map
*.sass.map
*.scss.map

### SublimeText ###
# Cache files for Sublime Text
*.tmlanguage.cache
*.tmPreferences.cache
*.stTheme.cache

# Workspace files are user-specific
*.sublime-workspace

# Project files should be checked into the repository, unless a significant
# proportion of contributors will probably not be using Sublime Text
# *.sublime-project

# SFTP configuration file
sftp-config.json

# Package control specific files
Package Control.last-run
Package Control.ca-list
Package Control.ca-bundle
Package Control.system-ca-bundle
Package Control.cache/
Package Control.ca-certs/
Package Control.merged-ca-bundle
Package Control.user-ca-bundle
oscrypto-ca-bundle.crt
bh_unicode_properties.cache

# Sublime-github package stores a github token in this file
# https://packagecontrol.io/packages/sublime-github
GitHub.sublime-settings

### Windows ###
# Windows thumbnail cache files
Thumbs.db
ehthumbs.db
ehthumbs_vista.db

# Dump file
*.stackdump

# Folder config file
[Dd]esktop.ini

# Recycle Bin used on file shares
$RECYCLE.BIN/

# Windows Installer files
*.cab
*.msi
*.msix
*.msm
*.msp

# Windows shortcuts
*.lnk


# End of https://www.gitignore.io/api/node,sublimetext,windows,macos,sass
````

## File: public/demos/atividade-landingpage/index.html
````html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Landing Page</title>
    <link href="https://fonts.googleapis.com/css?family=Heebo:400,400i,500,700|Titillium+Web:600" rel="stylesheet">
    <link rel="stylesheet" href="dist/css/style.css">
    <script src="https://unpkg.com/scrollreveal@4.0.0/dist/scrollreveal.min.js"></script>
</head>
<body class="is-boxed">
    <div class="body-wrap boxed-container">
        <header class="site-header">
            <div class="container">
                <div class="site-header-inner">
                    <div class="brand header-brand">
                        <h1 class="m-0">
                            <a href="#">	
								<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
								    <title>Landing Page</title>
								    <defs>
								        <linearGradient x1="0%" y1="0%" y2="100%" id="logo-a">
								            <stop stop-color="#4353FF" offset="0%"/>
								            <stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="0%" y1="0%" y2="100%" id="logo-b">
								            <stop stop-color="#4353FF" offset="0%"/>
								            <stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="0%" y1="0%" y2="100%" id="logo-c">
								            <stop stop-color="#78F9FF" stop-opacity=".24" offset="0%"/>
								            <stop stop-color="#43F1FF" offset="55.496%"/>
								            <stop stop-color="#43F1FF" stop-opacity=".24" offset="100%"/>
								        </linearGradient>
								    </defs>
								    <g fill="none" fill-rule="evenodd">
								        <path d="M4 0h12v16H0V4a4 4 0 0 1 4-4z" fill="url(#logo-a)"/>
								        <path d="M16 16h16v12a4 4 0 0 1-4 4H16V16z" fill="url(#logo-b)"/>
								        <path d="M11.5 20.5H.5v1h10v10h1v-11z" stroke="url(#logo-c)" transform="matrix(-1 0 0 1 12 0)"/>
								        <path d="M31.5.5h-11v1h10v10h1V.5z" stroke="url(#logo-c)" transform="matrix(1 0 0 -1 0 12)"/>
								    </g>
								</svg>
                            </a>
                        </h1>
                    </div>
                </div>
            </div>
        </header>

        <main>
            <section class="hero">
                <div class="container">
                    <div class="hero-inner">
						<div class="hero-copy">
	                        <h1 class="hero-title mt-0 is-revealing">Equipe Pocket Script</h1>
	                        <p class="hero-paragraph is-revealing">Nosso modelo de <font face="Times"> Landing Page </font> funciona em todos os dispositivos, portanto, você só precisa configurá-lo uma vez e obter belos resultados para sempre.</p>
							<div class="hero-form field field-grouped is-revealing">
	                            <div class="control control-expanded">
	                                <input class="input" type="email" name="email" placeholder="Digite seu email&hellip;">
	                            </div>
	                            <div class="control">
	                                <a class="button button-primary button-block" href="#">Cadastre agora</a>
	                            </div>
	                        </div>
						</div>
						<div class="hero-illustration">
							<div class="hero-bg">
								<svg width="720" height="635" xmlns="http://www.w3.org/2000/svg">
								    <defs>
								        <linearGradient x1="50%" y1="0%" x2="50%" y2="97.738%" id="a">
								            <stop stop-color="#151616" offset="0%"/>
								            <stop stop-color="#222424" offset="100%"/>
								        </linearGradient>
								    </defs>
								    <path d="M0 0h720v504.382L279.437 630.304c-53.102 15.177-108.454-15.567-123.631-68.669-.072-.25-.142-.5-.211-.75L0 0z" fill="url(#a)" fill-rule="evenodd"/>
								</svg>
							</div>
							<div class="hero-square hero-square-1 is-moving-object is-rotating">
								<svg width="220" height="220" xmlns="http://www.w3.org/2000/svg">
									<defs>
										<linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="square-1-a">
											<stop stop-color="#4353FF" offset="0%"/>
											<stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
										</linearGradient>
										<linearGradient x1="18.74%" y1="17.384%" x2="96.787%" y2="88.669%" id="square-1-b">
											<stop stop-color="#43F1FF" stop-opacity="0" offset="0%"/>
											<stop stop-color="#43F1FF" offset="53.489%"/>
											<stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
										</linearGradient>
									</defs>
									<g fill="none" fill-rule="evenodd">
										<path fill="url(#square-1-a)" opacity=".64" d="M0 0h220v220H0z"/>
										<path d="M0 65.022V61.7c51.102-26.116 77.322-13.388 77.322 38.41 0 57.718 25.944 67.701 79.782 30.373l1.709 2.466c-55.678 38.604-84.491 27.517-84.491-32.839 0-49.494-24.315-61.27-74.322-35.087z" fill="url(#square-1-b)" fill-rule="nonzero" opacity=".701"/>
										<path d="M113.203 220c2.943-57.607 37.666-164 90.473-164 4.973 0 10.458.203 16.324.614v77.24c-5.819.237-11.3 1.007-16.324 2.458-32.685 9.44-57.608 55.87-72.976 83.688h-17.497z" fill-opacity=".096" fill="#43F1FF"/>
									</g>
								</svg>
							</div>
							<div class="hero-square hero-square-2 is-moving-object is-rotating">
								<svg width="88" height="88" xmlns="http://www.w3.org/2000/svg">
									<defs>
										<linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="square-2-a">
											<stop stop-color="#4353FF" offset="0%"/>
											<stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
										</linearGradient>
										<linearGradient x1="-31.43%" y1="104.265%" x2="143.71%" y2="43.581%" id="square-2-b">
											<stop stop-color="#43F1FF" stop-opacity=".24" offset="0%"/>
											<stop stop-color="#43F1FF" stop-opacity=".16" offset="100%"/>
										</linearGradient>
									</defs>
									<g fill="none" fill-rule="evenodd">
										<path fill="url(#square-2-a)" d="M0 0h88v88H0z"/>
										<path d="M19.717 36.579C13.824 33.969 7.004 32.555 0 31.535V0h88v88H76.869C59.773 67.766 40.697 45.872 19.717 36.579z" fill="url(#square-2-b)"/>
									</g>
								</svg>
							</div>
							<div class="hero-square hero-square-3 is-moving-object is-rotating">
								<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg">
								    <defs>
								        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="square-3-a">
								            <stop stop-color="#4353FF" offset="0%"/>
								            <stop stop-color="#4353FF" stop-opacity=".16" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="-58.825%" y1="39.622%" x2="81.589%" y2="-11.971%" id="square-3-b">
								            <stop stop-color="#43F1FF" stop-opacity=".24" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity=".163" offset="100%"/>
								        </linearGradient>
								    </defs>
								    <g fill="none" fill-rule="evenodd" opacity=".64">
								        <path fill="url(#square-3-a)" d="M0 0h64v64H0z"/>
								        <path d="M14.03 0C27.176 13.07 42 27.791 42 38.165c0 17.46-14.154-11.127-31.614-11.127-2.67 0-6.289.931-10.386 2.406V0h14.03z" fill="url(#square-3-b)"/>
								    </g>
								</svg>
							</div>
							<div class="hero-square hero-square-4 is-moving-object is-rotating">
								<svg width="320" height="320" xmlns="http://www.w3.org/2000/svg">
								    <defs>
								        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="square-4-a">
								            <stop stop-color="#4353FF" offset="0%"/>
								            <stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="18.74%" y1="17.384%" x2="96.787%" y2="88.669%" id="square-4-b">
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="0%"/>
								            <stop stop-color="#43F1FF" offset="53.489%"/>
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="0%" y1="57.64%" x2="94.346%" y2="8.32%" id="square-4-c">
								            <stop stop-color="#43F1FF" stop-opacity=".24" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity=".16" offset="100%"/>
								        </linearGradient>
								        <radialGradient cx="100%" cy="100%" fx="100%" fy="100%" r="136.8%" id="square-4-d">
								            <stop stop-color="#43F1FF" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
								        </radialGradient>
								        <radialGradient cx="100%" cy="100%" fx="100%" fy="100%" r="140.264%" id="square-4-e">
								            <stop stop-color="#43F1FF" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
								        </radialGradient>
								        <radialGradient cx="100%" cy="100%" fx="100%" fy="100%" r="137.638%" id="square-4-f">
								            <stop stop-color="#43F1FF" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
								        </radialGradient>
								    </defs>
								    <g fill="none" fill-rule="evenodd">
								        <rect fill="url(#square-4-a)" width="320" height="320" rx="2"/>
								        <path d="M278.958 209.715c-54.758 37.966-82.136 27.43-82.136-31.606s-34.335-65.905-103.005-20.607C49.492 185.246 33.604 160.412 46.154 83" stroke="url(#square-4-b)" stroke-width="3"/>
								        <path d="M71.05 41.844c57.243-16.532 154.657 38.697 154.657-16.532 0-8.934-4.692-17.934-10.123-25.312H0v99.92c19.6-22.665 44.942-50.536 71.05-58.076z" fill="url(#square-4-c)"/>
								        <path d="M320 320V66C179.72 66 66 179.72 66 320h254z" fill="url(#square-4-d)" opacity=".16"/>
								        <path d="M320 320V131c-104.382 0-189 84.618-189 189h189z" fill="url(#square-4-e)" opacity=".32"/>
								        <path d="M320 320V196c-68.483 0-124 55.517-124 124h124z" fill="url(#square-4-f)"/>
								    </g>
								</svg>
							</div>
							<div class="hero-square hero-square-5 is-moving-object is-rotating">
								<svg width="141" height="140" xmlns="http://www.w3.org/2000/svg">
								    <defs>
								        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="square-5-a">
								            <stop stop-color="#4353FF" offset="0%"/>
								            <stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="27.288%" y1="50%" x2="172.696%" y2="-8.701%" id="square-5-b">
								            <stop stop-color="#43F1FF" stop-opacity=".24" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity=".16" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="18.74%" y1="17.384%" x2="96.787%" y2="88.669%" id="square-5-c">
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="0%"/>
								            <stop stop-color="#43F1FF" offset="53.489%"/>
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
								        </linearGradient>
								    </defs>
								    <g fill="none" fill-rule="evenodd">
								        <path opacity=".24" fill="url(#square-5-a)" d="M19 18h128v128H19z" transform="translate(-6 -6)"/>
								        <path d="M147 76.088V18h-35.004c-4.63 24.206-16.838 55.057-44.819 79.224-63.217 54.6 46.59-21.136 79.823-21.136z" opacity=".24" fill="url(#square-5-b)" transform="translate(-6 -6)"/>
								        <path d="M0 0l39.459 40.249" stroke="url(#square-5-c)" stroke-width="3" transform="translate(-6 -6)"/>
								    </g>
								</svg>
							</div>
							<div class="hero-square hero-square-6 is-moving-object is-rotating">
								<svg width="128" height="128" xmlns="http://www.w3.org/2000/svg">
								    <defs>
								        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="square-6-a">
								            <stop stop-color="#4353FF" offset="0%"/>
								            <stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="14.98%" y1="57.941%" x2="95.966%" y2="33.366%" id="square-6-b">
								            <stop stop-color="#43F1FF" stop-opacity=".24" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity=".16" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="97.033%" y1="97.033%" x2="0%" y2="0%" id="square-6-c">
								            <stop stop-color="#43F1FF" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity=".24" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="18.74%" y1="17.384%" x2="96.787%" y2="88.669%" id="square-6-d">
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="0%"/>
								            <stop stop-color="#43F1FF" offset="53.489%"/>
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
								        </linearGradient>
								    </defs>
								    <g fill="none" fill-rule="evenodd">
								        <path fill="url(#square-6-a)" d="M0 0h128v128H0z"/>
								        <path d="M27.652 128H0V32.762c13.602-4.224 26.559-6.606 36.988-6.606 42.25 0-38.976 13.508-19.488 50.235C25.002 90.529 28.544 109.73 27.652 128z" fill="url(#square-6-b)"/>
								        <path fill="url(#square-6-c)" opacity=".32" d="M88 88h40v40H88z"/>
								        <path d="M69 68l39.459 40.249" stroke="url(#square-6-d)" stroke-width="3"/>
								    </g>
								</svg>
							</div>
							<div class="hero-square hero-square-7 is-moving-object is-rotating">
								<svg width="64" height="64" xmlns="http://www.w3.org/2000/svg">
								    <defs>
								        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="square-7-a">
								            <stop stop-color="#4353FF" offset="0%"/>
								            <stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
								        </linearGradient>
								        <radialGradient cx="-5.754%" cy="67.691%" fx="-5.754%" fy="67.691%" r="140.869%" gradientTransform="scale(-1 -.64163) rotate(55.582 1.643 -.08)" id="square-7-b">
								            <stop stop-color="#43F1FF" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
								        </radialGradient>
								        <linearGradient x1="0%" y1="23.176%" x2="96.787%" y2="88.669%" id="square-7-c">
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="0%"/>
								            <stop stop-color="#43F1FF" offset="32.912%"/>
								            <stop stop-color="#43F1FF" stop-opacity="0" offset="100%"/>
								        </linearGradient>
								    </defs>
								    <g fill="none" fill-rule="evenodd" opacity=".601">
								        <path fill="url(#square-7-a)" d="M0 0h64v64H0z"/>
								        <path d="M0 64V.1C22.901 1.644 41 20.709 41 44c0 7.202-1.73 14-4.798 20H0z" fill="url(#square-7-b)"/>
								        <path d="M63.925 58.495c-4.136-2.459-9.143-4.747-15.272-6.916-23.745-8.402-32.768-20.182-27.972-32.9 2.7-7.16 9.914-13.947 18.763-18.679h7.221c-10.84 4.263-20.209 11.866-23.177 19.737-4.076 10.81 3.808 21.103 26.166 29.014 5.524 1.955 10.252 4.048 14.271 6.3v3.444z" fill="url(#square-7-c)" fill-rule="nonzero"/>
								    </g>
								</svg>
							</div>
							<div class="hero-square hero-square-8 is-moving-object is-rotating">
								<svg width="40" height="40" xmlns="http://www.w3.org/2000/svg">
								    <defs>
								        <linearGradient x1="50%" y1="0%" x2="50%" y2="100%" id="square-8-a">
								            <stop stop-color="#4353FF" offset="0%"/>
								            <stop stop-color="#4353FF" stop-opacity=".32" offset="100%"/>
								        </linearGradient>
								        <linearGradient x1="66.071%" y1="50%" x2="168.952%" y2="11.585%" id="square-8-b">
								            <stop stop-color="#43F1FF" stop-opacity=".123" offset="0%"/>
								            <stop stop-color="#43F1FF" stop-opacity=".16" offset="100%"/>
								        </linearGradient>
								    </defs>
								    <g fill="none" fill-rule="evenodd">
								        <path fill="url(#square-8-a)" opacity=".24" d="M0 0h40v40H0z"/>
								        <path d="M40 0h-4.67c-.999 7.225-3.804 17.536-12.85 25.35-15.393 13.294 5.041-.287 17.36-4.644L40 0z" fill="url(#square-8-b)"/>
								    </g>
								</svg>
							</div>
							<div class="hero-dots hero-dots-1 is-moving-object is-translating" data-translating-factor="160">
								<svg width="279" height="97" xmlns="http://www.w3.org/2000/svg">
								    <g fill="#43F1FF" fill-rule="evenodd">
								        <path d="M71.686 0l-2.899 1.334L68 4.157l.926 2.688L71.686 8l2.6-1.31L76 4.156l-1.295-2.94z"/>
								        <path fill-opacity=".64" d="M38.843 2l-1.45.667L37 4.079l.463 1.344 1.38.577 1.3-.655L41 4.079l-.648-1.47z"/>
								        <path fill-opacity=".24" d="M65.843 55l-1.45.667L64 57.079l.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".64" d="M94.765 29l-2.175 1-.59 2.118.695 2.016 2.07.866 1.95-.983 1.285-1.9-.972-2.204z"/>
								        <path fill-opacity=".8" d="M58.765 25l-2.175 1-.59 2.118.695 2.016 2.07.866 1.95-.983 1.285-1.9-.972-2.204z"/>
								        <path fill-opacity=".48" d="M18.843 44l-1.45.667L17 46.079l.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".64" d="M8.843 29l-1.45.667L7 31.079l.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".48" d="M32.843 29l-1.45.667L31 31.079l.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47zM.922 45l-.725.333L0 46.04l.232.672.69.289.65-.328L2 46.04l-.324-.735z"/>
								        <path fill-opacity=".24" d="M267.843 93l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".8" d="M275.765 75l-2.175 1-.59 2.118.695 2.016 2.07.866 1.95-.983 1.285-1.9-.972-2.204z"/>
								        <path fill-opacity=".48" d="M259.843 78l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								    </g>
								</svg>
							</div>
							<div class="hero-dots hero-dots-2 is-moving-object is-translating" data-translating-factor="120">
								<svg width="138" height="132" xmlns="http://www.w3.org/2000/svg">
								    <g fill="#43F1FF" fill-rule="evenodd">
								        <path d="M73.686 66l-2.899 1.334L70 70.157l.926 2.688L73.686 74l2.6-1.31L78 70.156l-1.295-2.94z"/>
								        <path fill-opacity=".64" d="M108.843 0l-1.45.667L107 2.079l.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".24" d="M135.843 53l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".64" d="M107.765 53l-2.175 1-.59 2.118.695 2.016 2.07.866 1.95-.983 1.285-1.9-.972-2.204z"/>
								        <path fill-opacity=".8" d="M128.765 23l-2.175 1-.59 2.118.695 2.016 2.07.866 1.95-.983 1.285-1.9-.972-2.204z"/>
								        <path fill-opacity=".48" d="M88.843 42l-1.45.667L87 44.079l.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".64" d="M78.843 27l-1.45.667L77 29.079l.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".48" d="M102.843 27l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47zM70.922 43l-.725.333-.197.706.232.672.69.289.65-.328.428-.633-.324-.735z"/>
								        <path d="M2.765 126L.59 127 0 129.118l.695 2.016 2.07.866 1.95-.983 1.285-1.9-.972-2.204z"/>
								        <path fill-opacity=".64" d="M24.843 127l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
								        <path fill-opacity=".48" d="M6.922 114l-.725.333-.197.706.232.672.69.289.65-.328.428-.633-.324-.735z"/>
								    </g>
								</svg>
							</div>
							<div class="hero-dots hero-dots-3 is-moving-object is-translating" data-translating-factor="160">
								<svg width="98" height="59" xmlns="http://www.w3.org/2000/svg">
								    <g fill="#43F1FF" fill-rule="evenodd">
								        <path d="M26.314 0l2.899 1.334L30 4.157l-.926 2.688L26.314 8l-2.6-1.31L22 4.156l1.295-2.94z"/>
								        <path fill-opacity=".64" d="M59.157 2l1.45.667L61 4.079l-.463 1.344-1.38.577-1.3-.655L57 4.079l.648-1.47z"/>
								        <path fill-opacity=".24" d="M32.157 55l1.45.667.393 1.412-.463 1.344-1.38.577-1.3-.655L30 57.079l.648-1.47z"/>
								        <path fill-opacity=".64" d="M3.235 29l2.175 1L6 32.118l-.695 2.016-2.07.866-1.95-.983L0 32.117l.972-2.204z"/>
								        <path fill-opacity=".8" d="M39.235 25l2.175 1 .59 2.118-.695 2.016-2.07.866-1.95-.983-1.285-1.9.972-2.204z"/>
								        <path fill-opacity=".48" d="M79.157 44l1.45.667.393 1.412-.463 1.344-1.38.577-1.3-.655L77 46.079l.648-1.47z"/>
								        <path fill-opacity=".64" d="M89.157 29l1.45.667.393 1.412-.463 1.344-1.38.577-1.3-.655L87 31.079l.648-1.47z"/>
								        <path fill-opacity=".48" d="M65.157 29l1.45.667.393 1.412-.463 1.344-1.38.577-1.3-.655L63 31.079l.648-1.47zM97.078 45l.725.333.197.706-.232.672-.69.289-.65-.328L96 46.04l.324-.735z"/>
								    </g>
								</svg>
							</div>
							<div class="hero-line hero-line-1">
								<svg width="344" height="217" xmlns="http://www.w3.org/2000/svg">
								    <defs>
								        <linearGradient x1="18.74%" y1="17.384%" x2="96.787%" y2="88.669%" id="line-1-a">
								            <stop stop-color="#5D6AFF" stop-opacity="0" offset="0%"/>
								            <stop stop-color="#5D6AFF" offset="53.489%"/>
								            <stop stop-color="#5D6AFF" stop-opacity="0" offset="100%"/>
								        </linearGradient>
								    </defs>
								    <path d="M340.86 180.664l2.281 3.287c-79.796 55.378-120.994 39.511-120.994-47.035 0-82.777-47.283-92.246-144.735-27.901-32.607 20.428-55.391 21.53-67.544 2.516C-1.882 93.147-3.092 56.053 5.987 0l3.948.64c-8.928 55.125-7.743 91.453 3.303 108.736 10.644 16.653 31.058 15.666 62.01-3.725 99.65-65.797 150.9-55.534 150.9 31.265 0 83.03 37.371 97.424 114.713 43.748z" fill="url(#line-1-a)" fill-rule="nonzero" transform="matrix(-1 0 0 1 343.141 0)"/>
								</svg>
							</div>
						</div>
                    </div>
                </div>
            </section>

            <section class="features section">
                <div class="container">
                    <div class="features-inner section-inner">
						<div class="features-wrap">
	                        <div class="feature">
	                            <div class="feature-inner">
									<div class="feature-header mb-16">
										<div class="feature-icon mr-16">
											<svg width="32" height="32" xmlns="http://www.w3.org/2000/svg">
											    <g fill-rule="nonzero" fill="none">
											        <path d="M7 8H1a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1zM19 8h-6a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" fill="#4353FF"/>
											        <path d="M19 20h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" fill="#43F1FF"/>
											        <path d="M31 8h-6a1 1 0 0 1-1-1V1a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" fill="#4353FF"/>
											        <path d="M7 20H1a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" fill="#43F1FF"/>
											        <path d="M7 32H1a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1z" fill="#4353FF"/>
											        <path d="M29.5 18h-3a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5z" fill="#43F1FF"/>
											        <path d="M17.5 30h-3a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5zM29.5 30h-3a.5.5 0 0 1-.5-.5v-3a.5.5 0 0 1 .5-.5h3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-.5.5z" fill="#4353FF"/>
											    </g>
											</svg>
		                                </div>
		                                <h4 class="feature-title m-0">Músicas</h4>
									</div>
	                                <p class="text-sm mb-0">Tudo sobre músicas, tanto Orientais quanto Ocidentais.</p>
	                            </div>
	                        </div>
							<div class="feature">
	                            <div class="feature-inner">
									<div class="feature-header mb-16">
										<div class="feature-icon mr-16">
											<svg width="32" height="32" xmlns="http://www.w3.org/2000/svg">
											    <g fill-rule="nonzero" fill="none">
											        <path d="M4 12H0V5a5.006 5.006 0 0 1 5-5h7v4H5a1 1 0 0 0-1 1v7z" fill="#43F1FF"/>
											        <path d="M32 12h-4V5a1 1 0 0 0-1-1h-7V0h7a5.006 5.006 0 0 1 5 5v7zM12 32H5a5.006 5.006 0 0 1-5-5v-7h4v7a1 1 0 0 0 1 1h7v4z" fill="#4353FF"/>
											        <path d="M27 32h-7v-4h7a1 1 0 0 0 1-1v-7h4v7a5.006 5.006 0 0 1-5 5z" fill="#43F1FF"/>
											    </g>
											</svg>
		                                </div>
		                                <h4 class="feature-title m-0">Filmes/Séries</h4>
									</div>
	                                <p class="text-sm mb-0">Novidades sobre seus filmes e séries preferidos.</p>
	                            </div>
	                        </div>
							<div class="feature">
	                            <div class="feature-inner">
									<div class="feature-header mb-16">
										<div class="feature-icon mr-16">
											<svg width="32" height="32" xmlns="http://www.w3.org/2000/svg">
											    <g fill="none" fill-rule="nonzero">
											        <path d="M16 9c2.206 0 4-1.794 4-4s-1.794-4-4-4-4 1.794-4 4 1.794 4 4 4z" fill="#4353FF"/>
											        <path d="M27 9c2.206 0 4-1.794 4-4s-1.794-4-4-4-4 1.794-4 4 1.794 4 4 4z" fill="#43F1FF"/>
											        <path d="M27 12c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4z" fill="#4353FF"/>
											        <path d="M5 23c-2.206 0-4 1.794-4 4s1.794 4 4 4 4-1.794 4-4-1.794-4-4-4z" fill="#43F1FF"/>
											        <path d="M27 23c-1.859 0-3.41 1.28-3.858 3h-3.284A3.994 3.994 0 0 0 17 23.142v-3.284c1.72-.447 3-2 3-3.858 0-2.206-1.794-4-4-4-1.859 0-3.41 1.28-3.858 3H8.858A3.994 3.994 0 0 0 6 12.142V8.858c1.72-.447 3-2 3-3.858 0-2.206-1.794-4-4-4S1 2.794 1 5c0 1.858 1.28 3.41 3 3.858v3.284c-1.72.447-3 2-3 3.858 0 2.206 1.794 4 4 4 1.859 0 3.41-1.28 3.858-3h3.284A3.994 3.994 0 0 0 15 19.858v3.284c-1.72.447-3 2-3 3.858 0 2.206 1.794 4 4 4 1.859 0 3.41-1.28 3.858-3h3.284c.447 1.72 2 3 3.858 3 2.206 0 4-1.794 4-4s-1.794-4-4-4z" fill="#4353FF"/>
											    </g>
											</svg>
		                                </div>
		                                <h4 class="feature-title m-0">Jogos Eletrônicos</h4>
									</div>
	                                <p class="text-sm mb-0">Notícias sobre o mundo dos jogos e lançamentos.</p>
	                            </div>
	                        </div>
						</div>
                    </div>
                </div>
            </section>
        </main>

        <footer class="site-footer">
			<div class="footer-bg">
				<svg width="385" height="305" xmlns="http://www.w3.org/2000/svg">
				    <defs>
				        <linearGradient x1="50%" y1="34.994%" x2="50%" y2="97.738%" id="footer-bg">
				            <stop stop-color="#151616" offset="0%"/>
				            <stop stop-color="#222424" offset="100%"/>
				        </linearGradient>
				    </defs>
				    <path d="M384.557 116.012V305H0L210.643 0l173.914 116.012z" fill="url(#footer-bg)" fill-rule="evenodd"/>
				</svg>
			</div>
			<div class="footer-dots is-moving-object is-translating" data-translating-factor="160">
				<svg width="69" height="91" xmlns="http://www.w3.org/2000/svg">
				    <g fill="#43F1FF" fill-rule="evenodd">
				        <path d="M37.105 41.007l-2.9 1.334-.786 2.823.926 2.689 2.76 1.154 2.6-1.31 1.714-2.533-1.296-2.94z"/>
				        <path fill-opacity=".64" d="M63.109 27.24l-1.45.666-.394 1.412.464 1.344 1.38.577 1.3-.655.856-1.266-.647-1.47z"/>
				        <path fill-opacity=".24" d="M66.226 86.638l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
				        <path fill-opacity=".64" d="M13.497 43.713l-2.175 1-.59 2.118.695 2.016 2.07.866 1.95-.983 1.285-1.9-.972-2.204z"/>
				        <path fill-opacity=".8" d="M59.076 56.658l-2.175 1-.59 2.117.695 2.017 2.07.866 1.949-.983 1.286-1.9-.972-2.204z"/>
				        <path fill-opacity=".48" d="M22.262 18.49l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
				        <path fill-opacity=".64" d="M23.422.5l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47z"/>
				        <path fill-opacity=".48" d="M2.637 12.5l-1.45.667-.393 1.412.463 1.344 1.38.577 1.3-.655.857-1.266-.648-1.47zM36.563 10.856l-.725.334-.197.706.232.672.69.288.65-.327.428-.633-.324-.735z"/>
				    </g>
				</svg>
			</div>
            <div class="container">
                <div class="site-footer-inner has-top-divider">
                    <div class="footer-copyright">&copy; 2023 Pocket Script, todos os direitos reservados</div>
					<ul class="footer-social-links list-reset">
						<li>
							<a href="#">
								<span class="screen-reader-text">Facebook</span>
								<svg width="16" height="16" xmlns="http://www.w3.org/2000/svg">
									<path d="M6.023 16L6 9H3V6h3V4c0-2.7 1.672-4 4.08-4 1.153 0 2.144.086 2.433.124v2.821h-1.67c-1.31 0-1.563.623-1.563 1.536V6H13l-1 3H9.28v7H6.023z" fill="#FFFFFF"/>
								</svg>
							</a>
						</li>
						<li>
							<a href="#">
								<span class="screen-reader-text">Twitter</span>
								<svg width="16" height="16" xmlns="http://www.w3.org/2000/svg">
									<path d="M16 3c-.6.3-1.2.4-1.9.5.7-.4 1.2-1 1.4-1.8-.6.4-1.3.6-2.1.8-.6-.6-1.5-1-2.4-1-1.7 0-3.2 1.5-3.2 3.3 0 .3 0 .5.1.7-2.7-.1-5.2-1.4-6.8-3.4-.3.5-.4 1-.4 1.7 0 1.1.6 2.1 1.5 2.7-.5 0-1-.2-1.5-.4C.7 7.7 1.8 9 3.3 9.3c-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.3 3.1 2.3-1.1.9-2.5 1.4-4.1 1.4H0c1.5.9 3.2 1.5 5 1.5 6 0 9.3-5 9.3-9.3v-.4C15 4.3 15.6 3.7 16 3z" fill="#FFFFFF"/>
								</svg>
							</a>
						</li>
						<li>
							<a href="#">
								<span class="screen-reader-text">Google</span>
								<svg width="16" height="16" xmlns="http://www.w3.org/2000/svg">
									<path d="M7.9 7v2.4H12c-.2 1-1.2 3-4 3-2.4 0-4.3-2-4.3-4.4 0-2.4 2-4.4 4.3-4.4 1.4 0 2.3.6 2.8 1.1l1.9-1.8C11.5 1.7 9.9 1 8 1 4.1 1 1 4.1 1 8s3.1 7 7 7c4 0 6.7-2.8 6.7-6.8 0-.5 0-.8-.1-1.2H7.9z" fill="#FFFFFF"/>
								</svg>
							</a>
						</li>
					</ul>
                </div>
            </div>
        </footer>
    </div>
</body>
</html>
````

## File: public/demos/atividade-landingpage/README.md
````markdown
# Ellie

A landing page template.

* [Getting started](#getting-started)

## Getting started
* First, ensure that node.js & npm are both installed. If not, choose your OS and installation method from [this page](https://nodejs.org/en/download/package-manager/) and follow the instructions.
* This template requires Node 14 to work. You can handle multiple node versions with [NVM](https://github.com/nvm-sh/nvm) 
* Next, use your command line to enter your project directory.
* This template comes with a ready-to-use package file called `package-sample.json`. You just need to rename it to `package.json`, then run `npm install` to install all of the dependencies into your project.

You're ready to go! Run any task by typing `npm run task` (where "task" is the name of the task in the `"scripts"` object). The most useful task for rapid development is `watch`. It will start a new server, open up a browser and watch for any SCSS or JS changes in the `src` directory; once it compiles those changes, the browser will automatically inject the changed file(s)!
````

## File: public/demos/conversor-de-moedas/index.html
````html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Conversor de Moeda</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="converter-container">
    <h1>Conversor de Moeda</h1>
    <div class="input-container">
      <label for="amount">Valor:</label>
      <input type="number" id="amount" placeholder="Digite o valor" />
    </div>
    <div class="input-container">
      <label for="fromCurrency">De:</label>
      <select id="fromCurrency"></select>
    </div>
    <div class="input-container">
      <label for="toCurrency">Para:</label>
      <select id="toCurrency"></select>
    </div>
    <button onclick="convertCurrency()">Converter</button>
    <p id="result"></p>
  </div>
  <script src="script.js"></script>
</body>
</html>
````

## File: public/demos/conversor-de-moedas/script.js
````javascript
const ratesCache = {};

async function fetchRates(baseCurrency) {
  const base = encodeURIComponent(baseCurrency);
  if (ratesCache[base]) {
    return ratesCache[base];
  }

  const response = await fetch(`https://open.er-api.com/v6/latest/${base}`);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  if (data.result !== "success" || !data.rates) {
    throw new Error("Resposta inválida da API de câmbio");
  }

  ratesCache[base] = data.rates;
  return data.rates;
}

document.addEventListener("DOMContentLoaded", async () => {
  const fromCurrency = document.getElementById("fromCurrency");
  const toCurrency = document.getElementById("toCurrency");
  const resultEl = document.getElementById("result");

  try {
    const rates = await fetchRates("USD");
    const currencies = Object.keys(rates);

    currencies.forEach((currency) => {
      const option1 = document.createElement("option");
      option1.value = currency;
      option1.text = currency;
      fromCurrency.add(option1);

      const option2 = document.createElement("option");
      option2.value = currency;
      option2.text = currency;
      toCurrency.add(option2);
    });

    fromCurrency.value = "USD";
    if (rates.BRL) {
      toCurrency.value = "BRL";
    }
  } catch (error) {
    console.error("Erro ao carregar moedas:", error);
    resultEl.textContent = "Não foi possível carregar as moedas disponíveis.";
  }
});

async function convertCurrency() {
  const amountRaw = document.getElementById("amount").value;
  const amount = Number.parseFloat(amountRaw);
  const fromCurrency = document.getElementById("fromCurrency").value;
  const toCurrency = document.getElementById("toCurrency").value;
  const resultEl = document.getElementById("result");

  if (!Number.isFinite(amount) || amount <= 0) {
    resultEl.textContent = "Informe um valor numérico maior que zero.";
    return;
  }

  if (!fromCurrency || !toCurrency) {
    resultEl.textContent = "Selecione as moedas para conversão.";
    return;
  }

  resultEl.textContent = "Convertendo...";

  try {
    const rates = await fetchRates(fromCurrency);
    const rate = rates[toCurrency];
    if (typeof rate !== "number") {
      resultEl.textContent = "Taxa de conversão indisponível para esta moeda.";
      return;
    }

    const result = (amount * rate).toFixed(2);
    resultEl.textContent = `${amount} ${fromCurrency} = ${result} ${toCurrency}`;
  } catch (error) {
    console.error("Erro ao converter moeda:", error);
    resultEl.textContent = "Erro ao consultar a cotação. Tente novamente.";
  }
}

window.convertCurrency = convertCurrency;
````

## File: public/demos/conversor-de-moedas/styles.css
````css
body {
    font-family: 'Arial', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    margin: 0;
  }
  
  .converter-container {
    text-align: center;
  }
  
  .input-container {
    margin-bottom: 10px;
  }
  
  button {
    cursor: pointer;
  }
````

## File: public/demos/site-blog/dark_mode/index.html
````html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="refresh" content="0; url=../" />
  <title>Redirecionando para o Blog…</title>
  <script>
    window.location.replace('../');
  </script>
</head>
<body>
  <p>A versão escura foi unificada no tema alternável. <a href="../">Abrir blog</a>.</p>
</body>
</html>
````

## File: public/demos/site-blog/index.html
````html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog Website </title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css">
    <link rel="stylesheet" href="style.css">
    <style>
        .buttonContainer button {
    background-color: rgba(126, 43, 194, 0.85);
    width: 100%;
    border: none;
    padding: 15px;
    color: rgba(255, 255, 255, 0.9);
    font-size: 15px;
    cursor: pointer;
    border-radius: 10px;
    box-shadow: 0 0 3px 1px rgba(126, 43, 194, 0.65);
}

.buttonContainer button:hover {
    opacity: 0.8;
}

.button-arrow {
    position: fixed;
    bottom: 0;
    left: 0;
    margin: 5px;
}

.button-arrow .arrow {
    background-color: indigo;
    opacity: 0.3;
    color: white;
    font-size: 30px;
    padding: 0 5px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.button-arrow .arrow:hover {
    opacity: 1;
}
    </style>

</head>
<body>
<header class="header">

    <a href="#" class="logo"><span>Pocket</span>Script</a>

    <nav class="navbar">
        <a href="#banner">Home</a>
        <a href="#posts">Minhas Postagens</a>
        <a href="#contact">Contatos</a>
    </nav>

    <div class="icons">
        <button type="button" id="theme-toggle" class="icon-btn" aria-label="Alternar tema claro e escuro" aria-pressed="false">
            <i class="fas fa-moon" aria-hidden="true"></i>
        </button>
        <i class="fas fa-bars" id="menu-bars"></i>
        <i class="fas fa-search" id="search-icon"></i> 
    </div>

    <form action="" class="search-form">
        <input type="search" name="" placeholder="search here..." id="search-box">
        <label for="search-box" class="fas fa-search"></label>
    </form>

</header>
<section class="banner" id="banner">

    <div class="content">
        <h3>Explore o mundo Pop</h3>
        <p>Bem-vindo ao nosso blog de cultura pop, onde mergulhamos nas profundezas do mundo da música, cinema, televisão, videogames, quadrinhos e tudo mais que encanta os corações dos aficionados por entretenimento. Aqui, celebramos a magia dos ícones da cultura pop e exploramos os cantos mais intrigantes do universo do entretenimento.</p>
        <a href="#" class="btn">Nossos blogs</a>
    </div>

</section>
<section class="container" id="posts">

    <div class="posts-container">

        <div class="post">
            <img src="images/blog-1.jpg" alt="" class="image">
            <div class="date">
                <i class="far fa-clock"></i>
                <span>21 de Jun de 2023</span>
            </div>
            <h3 class="title">Representatividade latina no Met Gala ao longo dos anos</h3>
            <p class="text">O Met Gala é um dos eventos mais prestigiados da indústria da moda e tem sido uma plataforma para celebrar a diversidade e a criatividade ao longo dos anos. 
            Ao longo das edições do Met Gala, inúmeros artistas, estilistas e personalidades latinas deixaram sua marca no tapete vermelho, trazendo a riqueza e o estilo cultural latino para o centro das atenções. 
             Nomes como Oscar de la Renta, Carolina Herrera e Rei Kawakubo da Comme des Garçons são apenas alguns dos designers latino-americanos que deixaram uma marca duradoura no mundo da moda através de suas criações icônicas apresentadas no tapete vermelho do Met Gala. 
             Cada um deles trouxe sua própria perspectiva e estilo latino para o evento, deixando uma impressão duradoura na indústria da moda e inspirando outros a abraçarem suas raízes culturais. </p>
            <p class="text">Embora a representatividade latina no Met Gala tenha aumentado ao longo dos anos, é importante destacar que ainda há muito a ser feito para garantir a inclusão e o reconhecimento de todas as vozes latinas. 
             A indústria da moda continua a enfrentar desafios em termos de diversidade e igualdade, e é fundamental que sejam tomadas medidas para garantir que todas as comunidades sejam representadas de maneira justa e autêntica. 
             No entanto, é encorajador ver a crescente presença de talentos latinos no Met Gala e a maneira como eles têm contribuído para ampliar o alcance da cultura latina na esfera global da moda e do entretenimento.</p>
            <div class="links">
                <a href="#" class="user">
                    <i class="far fa-user"></i>
                    <span> Suzana</span>
                </a>
                <a href="#" class="icon">
                    <i class="far fa-comment"></i>
                    <span>(45)</span>
                </a>
                <a href="#" class="icon">
                    <i class="far fa-share-square"></i>
                    <span>(29)</span>
                </a>
            </div>
        </div>

        <div class="post">
            <img src="images/blog-2.png" alt="" class="image">
            <div class="date">
                <i class="far fa-clock"></i>
                <span>21 de Jun de 2023</span>
            </div>
            <h3 class="title">Rivalidade feminina onde? Se eu sei que sou melhor que essa "v4d1a"</h3>
            <p class="text">A rivalidade feminina é um tema que muitas vezes permeia as narrativas e representações femininas no cinema. No entanto, uma abordagem interessante para evitar essa rivalidade é a substituição de uma personagem feminina por um personagem masculino no novo filme live action da Barbie.</p>
            <p class="text">Essa escolha pode proporcionar uma nova perspectiva, mostrando a importância da colaboração e do apoio mútuo entre as mulheres, em vez de alimentar a competição. Ao destacar a união e a solidariedade, o filme tem o potencial de transmitir mensagens positivas sobre o empoderamento feminino, incentivando as espectadoras a se apoiarem e celebrarem as conquistas umas das outras.</p>
            <div class="links">
                <a href="#" class="user">
                    <i class="far fa-user"></i>
                    <span>por Yuri</span>
                </a>
                <a href="#" class="icon">
                    <i class="far fa-comment"></i>
                    <span>(45)</span>
                </a>
                <a href="#" class="icon">
                    <i class="far fa-share-square"></i>
                    <span>(29)</span>
                </a>
            </div>
        </div>

        <div class="post">
            <img src="images/blog-3.jpg" alt="" class="image">
            <div class="date">
                <i class="far fa-clock"></i>
                <span>21 de Jun de 2023</span>
            </div>
            <h3 class="title">Taylor Swift: 'Já eras tour' no Brasil</h3>
            <p class="text">Um problema recorrente em eventos de grande demanda, como os shows da Taylor Swift, são os cambistas.
                Cambistas são pessoas que compram ingressos em grande quantidade com o objetivo de revendê-los por preços muito mais altos, aproveitando-se da demanda e da dificuldade dos fãs em conseguir ingressos genuínos.
                Além de ser uma atividade ilegal, os cambistas prejudicam os fãs legítimos ao inflacionar os preços dos ingressos, tornando-os inacessíveis para muitas pessoas que gostariam de assistir aos shows.
                Ao comprar ingressos diretamente dos canais oficiais, os fãs têm uma garantia maior de que estão adquirindo ingressos válidos e autênticos.</p>
            <p class="text">Os shows da Taylor Swift no Brasil têm sido muito aguardados e disputados, e a presença de cambistas é um desafio enfrentado pelos organizadores de eventos.
                É importante que tanto os fãs quanto as autoridades continuem a tomar medidas para combater essa prática ilegal, garantindo que os ingressos sejam vendidos a preços justos e acessíveis para todos que desejam assistir aos shows de seus artistas favoritos.</p>
            <div class="links">
                <a href="#" class="user">
                    <i class="far fa-user"></i>
                    <span>Por Vitor</span>
                </a>
                <a href="#" class="icon">
                    <i class="far fa-comment"></i>
                    <span>(45)</span>
                </a>
                <a href="#" class="icon">
                    <i class="far fa-share-square"></i>
                    <span>(29)</span>
                </a>
            </div>
        </div>
        <div class="post">
            <img src="images/blog-4.jpg" alt="" class="image">
            <div class="date">
                <i class="far fa-clock"></i>
                <span>21 de Jun de 2023</span>
            </div>
            <h3 class="title">O link é 🫳🏳️‍🌈?</h3>
            <p class="text">A teoria de que o personagem Link, da série de jogos "The Legend of Zelda", é gay é um tópico que tem gerado discussões e especulações entre os fãs.
                É importante observar que essa teoria não tem confirmação oficial da Nintendo, a desenvolvedora dos jogos, e se baseia principalmente em interpretações subjetivas e leituras pessoais dos jogadores.
                A origem dessa teoria remonta ao fato de que a série "The Legend of Zelda" é conhecida por suas narrativas complexas e personagens carismáticos, e muitos fãs têm explorado a possibilidade de relacionamentos além do tradicionalmente retratado entre Link e a Princesa Zelda.</p>
            <p class="text">No entanto, até o momento, a Nintendo não explorou abertamente a sexualidade de Link ou de outros personagens principais da série "The Legend of Zelda".
                Essas teorias e discussões mostram a importância do envolvimento e da identificação emocional dos jogadores com os personagens, independentemente de sua orientação sexual.
                A interpretação dos personagens e suas histórias é, em última instância, uma questão pessoal e subjetiva que pode variar de jogador para jogador.</p>
            <div class="links">
                <a href="#" class="user">
                    <i class="far fa-user"></i>
                    <span>Por Sabrina</span>
                </a>
                <a href="#" class="icon">
                    <i class="far fa-comment"></i>
                    <span>(45)</span>
                </a>
                <a href="#" class="icon">
                    <i class="far fa-share-square"></i>
                    <span>(29)</span>
                </a>
            </div>
        </div>
    </div>

    <div class="sidebar">

        <div class="box">
            <h3 class="title">Sobre nós</h3>
            <div class="about">
                <img src="images/user.png" alt="">
                <h3>Pocket Script</h3>
                <p>Somos uma equipe da disciplina de programação web e fizemos esse blog para ganhar nota</p>
                <div class="follow">
                    <a href="#" class="fab fa-facebook-f"></a>
                    <a href="#" class="fab fa-twitter"></a>
                    <a href="#" class="fab fa-instagram"></a>
                </div>
            </div>
        </div>

        <div class="box">
            <h3 class="title">categorias</h3>
            <div class="category">
                <a href="#"> movie <span>42</span></a>
                <a href="#"> photography <span>75</span> </a>
                <a href="#"> music <span>22</span> </a>
                <a href="#"> fashion <span>17</span> </a>
                <a href="#"> games <span>48</span> </a>
                <a href="#"> news <span>39</span> </a>
                <a href="#"> music <span>59</span> </a>
                <a href="#"> public <span>12</span> </a>
                <a href="#"> business <span>32</span> </a>
                <a href="#"> tours <span>18</span> </a>
            </div>
        </div>

        <div class="box">
            <h3 class="title">popular posts</h3>
            <div class="p-post">
                <a href="#">
                    <h3>01.Representatividade latina no Met Gala ao longo dos anos</h3>
                    <span><i class="far fa-clock"></i>1st may, 2021</span>
                </a>
                <a href="#">
                    <h3>02.Rivalidade feminina onde? Se eu sei que sou melhor que essa "v4d1a"</h3>
                    <span><i class="far fa-clock"></i>1st may, 2021</span>
                </a>
                <a href="#">
                    <h3>03.Taylor Swift: 'Já eras tour' no Brasil</h3>
                    <span><i class="far fa-clock"></i>1st may, 2021</span>
                </a>
                <a href="#">
                    <h3>03.O Link é 🫳🏳️‍🌈?</h3>
                    <span><i class="far fa-clock"></i>1st may, 2021</span>
                </a>
            </div>
        </div>

        <div class="box">
            <h3 class="title">popular tags</h3>
            <div class="tags">
                <a href="#">Movies</a>
                <a href="#">Photo</a>
                <a href="#">Music</a>
                <a href="#">K-pop</a>
                <a href="#">Games</a>
                <a href="#">Moda</a>
                <a href="#">Genshin Impact</a>
                <a href="#">Blackpink</a>
                <a href="#">Taylor Swift</a>
                <a href="#">LoL</a>
                <a href="#">Beyonce</a>
            </div>
        </div>

    </div>

</section>
<section class="contact" id="contact">

    <form action="">
        <h3>Contate-nos</h3>
        <div class="inputBox">
            <input type="text" placeholder="nome">
            <input type="email" placeholder="e-mail">
        </div>
        <div class="inputBox">
            <input type="número" placeholder="número">
            <input type="text" placeholder="assunto">
        </div>
        <textarea name="" placeholder="mensagem" id="" cols="30" rows="10"></textarea>
        <input type="submit" value="enviar" class="btn">
    </form>

</section>
<section class="footer">

    <div class="follow">
        <a href="#" class="fab fa-facebook-f"></a>
        <a href="#" class="fab fa-twitter"></a>
        <a href="#" class="fab fa-instagram"></a>
    </div>
    <div class="credit">Criado por <span>Pocket Script Developers</span> | Todos os direitos reservados</div>

</section>
<div class="button-arrow">
    <button class="arrow" onclick="back_toStart()">Volta aqui!</button>
  </div>
<script src="script.js"></script>
<script>
    function back_toStart() {
        location.replace("/")
    }
    </script>
    
</body>
</html>
````

## File: public/demos/site-blog/script.js
````javascript
let menu = document.querySelector('#menu-bars');
let navbar = document.querySelector('.navbar');
let searchIcon = document.querySelector('#search-icon');
let searchForm = document.querySelector('.search-form');
let themeToggle = document.querySelector('#theme-toggle');

function applyBlogTheme(isDark) {
  document.body.classList.toggle('dark-mode', isDark);
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', String(isDark));
    const icon = themeToggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-sun', isDark);
      icon.classList.toggle('fa-moon', !isDark);
    }
  }
}

const storedTheme = localStorage.getItem('site-blog-theme');
const initialDark = storedTheme
  ? storedTheme === 'dark'
  : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
applyBlogTheme(initialDark);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextDark = !document.body.classList.contains('dark-mode');
    applyBlogTheme(nextDark);
    localStorage.setItem('site-blog-theme', nextDark ? 'dark' : 'light');
  });
}

menu.onclick = () => {
  menu.classList.toggle('fa-times');
  navbar.classList.toggle('active');
  searchIcon.classList.remove('fa-times');
  searchForm.classList.remove('active');
};

searchIcon.onclick = () => {
  searchIcon.classList.toggle('fa-times');
  searchForm.classList.toggle('active');
  menu.classList.remove('fa-times');
  navbar.classList.remove('active');
};

window.onscroll = () => {
  menu.classList.remove('fa-times');
  navbar.classList.remove('active');
  searchIcon.classList.remove('fa-times');
  searchForm.classList.remove('active');
};
````

## File: public/demos/site-blog/style.css
````css
:root{
    --orange:#743890;
    --black:#333;
    --light-color:#777;
    --border:.1rem solid rgba(0,0,0,.2);
    --box-shadow:0 .5rem 1rem rgba(0,0,0,.1);
}

*{
    margin:0; padding:0;
    box-sizing: border-box;
    outline: none; border:none;
    text-decoration: none;
    font-family: Verdana, Geneva, Tahoma, sans-serif;
    font-weight: lighter;
}

html{
    font-size: 62.5%;
    overflow-x: hidden;
    scroll-behavior: smooth;
    scroll-padding-top: 6rem;
}

section{
    padding:2rem 7%;
}

.btn{
    margin-top: 1rem;
    display: inline-block;
    background:var(--black);
    color:#fff;
    border-radius: .5rem;
    padding:.9rem 3rem;
    cursor: pointer;
    font-size: 1.7rem;
}

.btn:hover{
    background:var(--orange);
}

.header{
    position: fixed;
    top:0; left:0; right:0;
    z-index: 1000;
    background: rgb(151, 85, 228);
    box-shadow: var(--box-shadow);
    display: flex;
    align-items: center;
    padding:1.2rem 7%;
}

.header .logo{
    color: #000000;
    font-size: 2.5rem;
    margin-right: auto;
}

.header .logo span{
    color: #3a1b49;
}

.header .navbar a{
    color: #0a030e;
    margin-right: 2rem;
    font-size: 1.7rem;
    text-transform: capitalize;
}

.header .navbar a:hover{
    color:var(--orange);
}

.header .icons i,
.header .icons .icon-btn i {
    height: 4.5rem;
    line-height: 4.5rem;
    width: 4.5rem;
    text-align: center;
    color: var(--black);
    background: #eee;
    border-radius: 50%;
    margin-left: .7rem;
    font-size: 1.7rem;
    cursor: pointer;
}

.header .icons .icon-btn {
    background: transparent;
    border: none;
    padding: 0;
}

.header .icons i:hover,
.header .icons .icon-btn:hover i {
    color:#fff;
    background:var(--orange);
}

.header .search-form{
    position: absolute;
    background:#fff;
    border-radius: .5rem;
    display: flex;
    align-items: center;
    box-shadow: var(--box-shadow);
    top:110%; right:7%;
    height:6rem;
    width:50rem;
    padding:1rem;
    display: none;
}

.header .search-form.active{
    display: flex;
}

.header .search-form #search-box{
    width:100%;
    border:var(--border);
    border-radius: .5rem;
    padding:1rem;
    font-size: 1.7rem;
    color:var(--black);
    height: 100%;
}

.header .search-form label{
    font-size: 2rem;
    padding-left: 1rem;
    padding-right: .5rem;
    cursor: pointer;
    color:var(--black);
}

.header .search-form label:hover{
    color:var(--orange);
}

#menu-bars{
    display: none;
}

.banner{
    min-height: 95vh;
    background:url(images/banner.jpg) no-repeat;
    background-size: cover;
    background-position: center;
    display: grid;
    place-items: center;
    padding-top: 8rem;
}

.banner .content{
    text-align: center;
    background:rgb(219, 202, 202);
    border-radius: 5rem;
    box-shadow: var(box-shadow);
    padding:3rem;
    max-width: 70rem;
}

.banner .content h3{
    font-size: 4rem;
    color:var(--black);
    text-transform: uppercase;
}

.banner .content p{
    font-size: 1.7rem;
    color:var(--light-color);
    padding:1rem 0;
    line-height: 1.5;
}

.container{
    display: grid;
    grid-template-columns: 2.5fr 1fr;
    gap:1.5rem;
    background:#eee;
}

.container .posts-container .post{
    width:100%;
    padding:2rem;
    background:#fff;
    border:var(--border);
    border-radius: .5rem;
    margin-bottom: 1.5rem;
}

.container .posts-container .post .image{
    height: 40rem;
    width:100%;
    border-radius: .5rem;
    object-fit: cover;
}

.container .posts-container .post .date{
    padding-top: 2rem;
    font-size: 1.5rem;
    color:var(--orange);
}

.container .posts-container .post .title{
    padding-top: 1.5rem;
    font-size: 2.5rem;
    color:var(--black);
}

.container .posts-container .post .text{
    color:var(--light-color);
    font-size: 1.6rem;
    line-height: 1.7;
    padding:1rem 0;
}

.container .posts-container .links{
    border-top: var(--border);
    margin-top: .5rem;
    padding-top: 1.5rem;
    display: flex;
    align-items: center;
}

.container .posts-container .links .user{
    margin-right: auto;
}

.container .posts-container .links .icon{
    padding-right: 1rem;
}

.container .posts-container .links a{
    font-size: 1.5rem;
    color:var(--light-color);
}

.container .posts-container .links a i{
    padding-right: .2rem;
    color:var(--black);
}

.container .posts-container .links a:hover{
    color:var(--orange);
}

.container .posts-container .links a:hover i{
    color:var(--orange);
}

.container .sidebar .box{
    border:var(--border);
    border-radius: .5rem;
    overflow:hidden;
    background:#fff;
    margin-bottom: 1.5rem;
}

.container .sidebar .box .title{
    padding:1.5rem;
    font-size: 2rem;
    color:#fff;
    background:var(--black);
    text-transform: capitalize;
}

.container .sidebar .box .about{
    text-align: center;
    padding:1rem 1.5rem;
}

.container .sidebar .box .about img{
    height: 15rem;
    width: 15rem;
    border-radius: 100%;
    object-fit: cover;
    margin:1rem 0;
}

.container .sidebar .box .about h3{
    color:var(--orange);
    font-size: 2rem;
}

.container .sidebar .box .about p{
    color:var(--light-color);
    font-size: 1.5rem;
    line-height: 1.5;
    padding:1rem;
}

.container .sidebar .box .about .follow{
    padding:1rem 0;
}

.container .sidebar .box .about .follow a{
    height: 4rem;
    line-height: 4rem;
    width: 4rem;
    border-radius: 50%;
    background:var(--black);
    color:rgb(201, 131, 241);
    font-size: 1.7rem;
    margin:0 .1rem;
}

.container .sidebar .box .about .follow a:hover{
    background:var(--orange);
}

.container .sidebar .box .category{
    padding:1rem 1.5rem;
}

.container .sidebar .box .category a{
    padding:.4rem 0;
    font-size: 1.5rem;
    color:var(--black);
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.container .sidebar .box .category a span{
    background:var(--light-color);
    color:#fff;
    border-radius: .5rem;
    padding:.5rem;
}

.container .sidebar .box .category a:hover{
    color:var(--orange);
}

.container .sidebar .box .category a:hover span{
    background-color:var(--orange);
}

.container .sidebar .box .p-post{
    padding:1rem 2rem;
}

.container .sidebar .box .p-post a{
    padding:1rem 0;
    display: block;
}

.container .sidebar .box .p-post a h3{
    color:var(--black);
    font-size: 2rem;
    padding-bottom: 1rem;
}

.container .sidebar .box .p-post a span{
    color:var(--light-color);
    font-size: 1.5rem;
}

.container .sidebar .box .p-post a span i{
    padding-right: .2rem;
}

.container .sidebar .box .p-post a:hover h3{
    color:var(--orange);
}

.container .sidebar .box .tags{
    padding:1rem;
}

.container .sidebar .box .tags a{
    display: inline-block;
    padding:1rem 1.5rem;
    font-size: 1.5rem;
    color:var(--black);
    border-radius: .5rem;
    border:var(--border);
    margin:.5rem;
}

.container .sidebar .box .tags a:hover{
    background:var(--black);
    color:#fff;
}

.contact{
    background:url(../images/contact-bg.jpg) no-repeat;
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
}

.contact form{
    background:rgb(250, 250, 250);
    box-shadow: var(--box-shadow);
    border-radius: .5rem;
    margin:2rem auto;
    max-width: 70rem;
    padding:2rem;
}

.contact form h3{
    color:var(--black);
    text-align: center;
    padding-bottom: 1.5rem;
    font-size: 3rem;
    text-transform: capitalize;
}

.contact form .inputBox{
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
}

.contact form .inputBox input,
.contact form textarea{
    width:100%;
    background:rgb(197, 176, 224);
    padding:1rem;
    margin:.7rem 0;
    border-radius: .5rem;
    color:var(--black);
    font-size: 1.7rem;
}

.contact form .inputBox input{
    width:49%;
}

.footer{
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.footer .credit{
    text-transform: capitalize;
    font-size: 2rem;
    color:var(--black);
    padding: 1rem 0;
}

.footer .credit span{
    color:var(--orange);
}

.footer .follow{
    padding: 1rem 0;
}

.footer .follow a{
    height:4.5rem;
    line-height:4.5rem;
    width:4.5rem;
    border-radius: 50%;
    font-size: 1.7rem;
    background:var(--black);
    color:#fff;
    margin:0 .1rem;
    text-align: center;
}

.footer .follow a:hover{
    background:var(--orange);
}













/* media queries  */

@media (max-width:991px){

    html{
        font-size: 55%;
    }

    .header{
        padding:1.5rem;
    }

    section{
        padding:2rem;
    }    

    .container{
        grid-template-columns: 2fr 1fr;
    }

}

@media (max-width:768px){

    #menu-bars{
        display: inline-block;
    }

    .header .search-form{
        top:100%; left: 0; right: 0;
        border-top: var(--border);
        width: 100%;
        border-radius: 0;
    }

    .header .navbar{
        position: absolute;
        top:100%; left: 0; right: 0;
        border-top: var(--border);
        border-bottom: var(--border);
        background: #fff;        
        display: none;
    }

    .header .navbar.active{
        display: block;
    }

    .header .navbar a{
        display: block;
        background:#f7f7f7;
        padding:1.5rem;
        margin:1.5rem;
        border-radius: .5rem;
        border:var(--border);
    }

    .container{
        grid-template-columns: 1fr;
        gap:0;
    }

    .container .posts-container .post .image{
        height: 30rem;;
    }

    .footer{
        flex-flow: column;
        text-align: center;
    }

}

@media (max-width:450px){

    html{
        font-size: 50%;
    }

    .contact form .inputBox input{
        width:100%;
    }    

}

body.dark-mode {
    --black: #e7ebef;
    --light-color: #a5b0bc;
    --border: .1rem solid rgba(255, 255, 255, .15);
    background: #0d0d10;
    color: #e7ebef;
}

body.dark-mode .header .icons i,
body.dark-mode .header .icons .icon-btn i {
    background: #1c1c24;
    color: #e7ebef;
}

body.dark-mode .header .search-form,
body.dark-mode .header .navbar,
body.dark-mode .header .navbar a {
    background: #17171f;
    color: #e7ebef;
}

body.dark-mode .header .search-form #search-box {
    background: #101016;
    color: #e7ebef;
}

body.dark-mode .banner .content {
    background: rgba(24, 24, 30, 0.92);
}

body.dark-mode .container {
    background: #0d0d10;
}

body.dark-mode .container .posts-container .post,
body.dark-mode .container .sidebar .box {
    background: #17171f;
}

body.dark-mode .container .sidebar .box .title,
body.dark-mode .btn {
    background: #743890;
    color: #ffffff;
}

body.dark-mode .btn:hover {
    background: #8e4ab0;
}

body.dark-mode .contact form {
    background: #17171f;
}

body.dark-mode .contact form .inputBox input,
body.dark-mode .contact form textarea {
    background: #232330;
    color: #e7ebef;
}

body.dark-mode .footer {
    background: #0d0d10;
}
````

## File: public/demos/site-climetempoapi/index.html
````html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Site Clima/Tempo</title>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap"
      rel="stylesheet"
    />

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.1.2/css/all.min.css" integrity="sha512-1sCRPdkRXhBV2PBLUdRb4tMg1w2YPf37qatUFeS7zlBy7jJI8Lf4VHwWfZZfpXtYSLy85pkm9GaYVYMfw5BC1A==" crossorigin="anonymous" referrerpolicy="no-referrer" />
    <link rel="stylesheet" href="styles.css" />
    <script src="scripts.js" defer></script>
    <style>
      .buttonContainer button {
    background-color: rgba(126, 43, 194, 0.85);
    width: 100%;
    border: none;
    padding: 15px;
    color: rgba(255, 255, 255, 0.9);
    font-size: 15px;
    cursor: pointer;
    border-radius: 10px;
    box-shadow: 0 0 3px 1px rgba(126, 43, 194, 0.65);
}

.buttonContainer button:hover {
    opacity: 0.8;
}

.button-arrow {
    position: fixed;
    bottom: 0;
    left: 0;
    margin: 5px;
}

.button-arrow .arrow {
    background-color: indigo;
    opacity: 0.3;
    color: white;
    font-size: 30px;
    padding: 0 5px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.button-arrow .arrow:hover {
    opacity: 1;
}
    </style>
  </head>
  <body>
    <div class="container">
      <div class="form">
        <h3>Confira o clima de uma cidade:</h3>
        <div class="form-input-container">
          <input
          type="text"
          placeholder="Digite o nome da cidade"
          id="city-input"
        />
        <button id="search">
          <i class="fa-solid fa-magnifying-glass"></i>
        </button>
        </div>
      </div>
      <div id="weather-data" class="hide">
        <h2><i class="fa-solid fa-location-dot"></i> <span id="city"></span> <img id="country"></img></h2>
        <p id="temperature"><span></span>&deg;C</p>
        <div id="description-container">
          <p id="description"></p>
          <img id="weather-icon" src="" alt="Condições atuais">
        </div>
        <div id="details-container">
          <p id="umidity">
            <i class="fa-solid fa-droplet"></i> 
            <span></span>
          </p>
          <p id="wind">
            <i class="fa-solid fa-wind"></i>
            <span></span>
          </p>
        </div>
      </div>
      <div id="error-message" class="hide">
        <p>Não foi possível encontrar o clima de uma cidade com este nome.</p>
      </div>
      <div id="loader" class="hide">
        <i class="fa-solid fa-spinner"></i>
      </div>
      <div id="suggestions">
        <button id="São Paulo">São Paulo</button>
        <button id="Rio de Janeiro">Rio de Janeiro</button>
        <button id="Fortaleza">Fortaleza</button>
        <button id="Belém">Belém</button>
        <button id="Natal">Natal</button>
        <button id="Salvador">Salvador</button>
        <button id="Brasília">Brasília</button>
        <button id="Curitiba">Curitiba</button>
      </div>
    </div>
    <div class="button-arrow">
      <button class="arrow" onclick="back_toStart()">Volta aqui!</button>
    </div>
    <script>
      function back_toStart() {
          location.replace("/")
      }
      </script>
  </body>
</html>
````

## File: public/demos/site-climetempoapi/scripts.js
````javascript
const WMO_WEATHER_MAP = {
  0: { desc: "Céu limpo", icon: "01d" },
  1: { desc: "Predominantemente limpo", icon: "02d" },
  2: { desc: "Parcialmente nublado", icon: "03d" },
  3: { desc: "Nublado", icon: "04d" },
  45: { desc: "Neblina", icon: "50d" },
  48: { desc: "Nevoeiro com geada", icon: "50d" },
  51: { desc: "Garoa leve", icon: "09d" },
  53: { desc: "Garoa moderada", icon: "09d" },
  55: { desc: "Garoa intensa", icon: "09d" },
  61: { desc: "Chuva leve", icon: "10d" },
  63: { desc: "Chuva moderada", icon: "10d" },
  65: { desc: "Chuva forte", icon: "10d" },
  71: { desc: "Neve leve", icon: "13d" },
  73: { desc: "Neve moderada", icon: "13d" },
  75: { desc: "Neve forte", icon: "13d" },
  80: { desc: "Pancadas de chuva leves", icon: "09d" },
  81: { desc: "Pancadas de chuva moderadas", icon: "09d" },
  82: { desc: "Pancadas de chuva fortes", icon: "09d" },
  95: { desc: "Trovoada", icon: "11d" },
  96: { desc: "Trovoada com granizo leve", icon: "11d" },
  99: { desc: "Trovoada com granizo forte", icon: "11d" },
};

const cityInput = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search");

const cityElement = document.querySelector("#city");
const tempElement = document.querySelector("#temperature span");
const descElement = document.querySelector("#description");
const weatherIconElement = document.querySelector("#weather-icon");
const countryElement = document.querySelector("#country");
const umidityElement = document.querySelector("#umidity span");
const windElement = document.querySelector("#wind span");

const weatherContainer = document.querySelector("#weather-data");
const errorMessageContainer = document.querySelector("#error-message");
const loader = document.querySelector("#loader");
const suggestionContainer = document.querySelector("#suggestions");
const suggestionButtons = document.querySelectorAll("#suggestions button");

const getWeatherData = async (city) => {
  const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=pt&format=json`;
  const geoRes = await fetch(geoURL);
  if (!geoRes.ok) {
    throw new Error(`Geocoding HTTP ${geoRes.status}`);
  }

  const geoData = await geoRes.json();
  const place = geoData.results && geoData.results[0];
  if (!place) {
    return null;
  }

  const forecastURL = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
  const weatherRes = await fetch(forecastURL);
  if (!weatherRes.ok) {
    throw new Error(`Forecast HTTP ${weatherRes.status}`);
  }

  const weatherData = await weatherRes.json();
  return { place, current: weatherData.current };
};

const showErrorMessage = () => {
  errorMessageContainer.classList.remove("hide");
};

const hideInformation = () => {
  errorMessageContainer.classList.add("hide");
  weatherContainer.classList.add("hide");
  suggestionContainer.classList.add("hide");
};

const showWeatherData = async (rawCity) => {
  const city = rawCity.trim();
  if (!city) {
    return;
  }

  hideInformation();
  loader.classList.remove("hide");

  try {
    const result = await getWeatherData(city);

    if (!result || !result.current) {
      showErrorMessage();
      return;
    }

    const { place, current } = result;
    const condition = WMO_WEATHER_MAP[current.weather_code] || {
      desc: "Condição climática atual",
      icon: "02d",
    };

    cityElement.textContent = place.name;
    tempElement.textContent = String(Math.round(current.temperature_2m));
    descElement.textContent = condition.desc;
    weatherIconElement.setAttribute(
      "src",
      `https://openweathermap.org/img/wn/${condition.icon}.png`
    );
    weatherIconElement.setAttribute("alt", condition.desc);

    if (place.country_code) {
      countryElement.setAttribute(
        "src",
        `https://flagcdn.com/w40/${place.country_code.toLowerCase()}.png`
      );
      countryElement.setAttribute("alt", `Bandeira ${place.country || place.country_code}`);
      countryElement.classList.remove("hide");
      countryElement.onerror = () => countryElement.classList.add("hide");
    } else {
      countryElement.classList.add("hide");
    }

    umidityElement.textContent = `${Math.round(current.relative_humidity_2m)}%`;
    windElement.textContent = `${Math.round(current.wind_speed_10m)}km/h`;

    weatherContainer.classList.remove("hide");
  } catch (error) {
    console.error("Erro ao consultar clima:", error);
    showErrorMessage();
  } finally {
    loader.classList.add("hide");
  }
};

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  showWeatherData(cityInput.value);
});

cityInput.addEventListener("keyup", (e) => {
  if (e.code === "Enter") {
    showWeatherData(e.target.value);
  }
});

suggestionButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const city = btn.getAttribute("id") || "";
    showWeatherData(city);
  });
});
````

## File: public/demos/site-climetempoapi/styles.css
````css
* {
  padding: 0;
  margin: 0;
  font-family: "Ubuntu", sans-serif;
}

body {
  background: linear-gradient(180deg, rgb(63, 0, 88) 0%, #cc09f3 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;

  background-position: center;
  background-size: cover;
}

.hide {
  display: none !important;
}

.container {
  background-color: #9900ff;
  box-shadow: rgba(0, 0, 0, 0.24) 0px 3px 8px;
  padding: 2rem;
  color: #fdfdfd;
  border-radius: 1rem;
  max-width: 400px;
}


.form h3 {
  margin-bottom: 1rem;
}

.form-input-container {
  display: flex;
}

.form input {
  padding: 0.8rem;
  border: none;
  flex: 1;
  border-radius: 4px;
}

.form button {
  padding: 0.8rem;
  min-width: 50px;
  margin-left: 8px;
  background-color: #8dd0f5;
  color: #fff;
  border: none;
  cursor: pointer;
  border-radius: 4px;
}


#weather-data,
#error-message,
#loader,
#suggestions {
  border-top: 1px solid #fff;
  margin-top: 1.5rem;
  padding-top: 1.5rem;
  text-align: center;
}

#weather-data h2 {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 0.6rem;
}

#weather-data h2 i {
  font-size: 1rem;
}

#weather-data span {
  margin: 0.6rem;
}

#temperature {
  font-size: 4rem;
}

#country {
  height: 15px;
}

#description-container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0.6rem 0;
}

#description {
  text-transform: capitalize;
  font-weight: bold;
}

#details-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

#details-container #umidity {
  border-right: 1px solid #fff;
  margin: 0.6rem;
  padding: 0.6rem;
}


#loader i {
  animation: rotate 1.5s linear infinite;
}

@keyframes rotate {
  to {
    transform: rotate(360deg);
  }
}


#suggestions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

#suggestions button {
  min-width: 150px;
  margin: 0.8rem;
  padding: 0.6rem 0.9rem;
  border-radius: 10rem;
  border: none;
  background-color: #0090dd;
  color: #fff;
  cursor: pointer;
  font-weight: bold;
  opacity: 0.8;
  transition: 0.4s;
}

#suggestions button:hover {
  opacity: 1;
}
````

## File: public/demos/site-clonedesite/index.html
````html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="shortcut icon" href="img/favicon.png" type="image/x-icon">
    <link rel="stylesheet" href="style.css">
    <script src="https://kit.fontawesome.com/17f4f369b6.js" crossorigin="anonymous"></script>
    <title>CloneGoogle</title>
    <style>
        #keyboard {
          display: none;
          position: fixed;
          bottom: 10px;
          left: 10px;
          background-color: #f1f1f1;
          border: 1px solid #ccc;
          padding: 10px;
          box-shadow: 2px 2px 5px rgba(0, 0, 0, 0.3);
          font-family: Arial, sans-serif;
          z-index: 9999;
        }
        
        #keyboard.visible {
          display: block;
        }
        
        #keyboard button {
          width: 40px;
          height: 40px;
          margin: 5px;
          font-size: 16px;
        }
        .buttonContainer button {
    background-color: rgba(126, 43, 194, 0.85);
    width: 100%;
    border: none;
    padding: 15px;
    color: rgba(255, 255, 255, 0.9);
    font-size: 15px;
    cursor: pointer;
    border-radius: 10px;
    box-shadow: 0 0 3px 1px rgba(126, 43, 194, 0.65);
}

.buttonContainer button:hover {
    opacity: 0.8;
}

.button-arrow {
    position: fixed;
    bottom: 0;
    left: 0;
    margin: 5px;
}

.button-arrow .arrow {
    background-color: indigo;
    opacity: 0.3;
    color: white;
    font-size: 30px;
    padding: 0 5px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.button-arrow .arrow:hover {
    opacity: 1;
}
    </style>
</head>
<body>
    <section>
        <header>
            <ul>
                <li><a href="https://mail.google.com/mail/?authuser=0">Gmail</a></li>
                <li><a href="https://www.google.com.br/imghp?hl=pt-BR&tab=ri&ogbl">Imagens</a></li>
                <li><a href="https://workspace.google.com/intl/pt-BR/features/"><img src="img/bars.png" alt=""></a></li>
                <button onclick="window.location.href='https://accounts.google.com/v3/signin/identifier?dsh=S-586600549%3A1686510517060247&continue=https%3A%2F%2Fmyaccount.google.com%3Futm_source%3Daccount-marketing-page%26utm_medium%3Dgo-to-account-button&ffgf=1&ifkv=Af_xneEvfIpD-XqnXR5-eUxS2TeloYIUHStF_IalC4ZT2UkB-J7On_Vx8nxCAbnTterHxZG6svwQ&service=accountsettings&flowName=GlifWebSignIn&flowEntry=ServiceLogin'" class="button-link">Fazer login</button>
            </ul>
        </header>
        <main class="main">
            <img src="img/google.png" alt="google">
            <div class="searchBox">
                <i class="fas fa-search"></i>
                <input type="text" class="search" onkeydown="handleKeyDown(event)">
                <i class="fas fa-keyboard" onclick="toggleKeyboard()"></i>
                <a href="pesquisaporvoz.html"><i class="fas fa-microphone"></i></a>
            </div>
            <div class="button">
                <button class="btn">Pesquisa Google</button>
                <button onclick="window.location.href='https://www.google.com/doodles'" class="button-link">Estou com sorte</button>
            </div>
        </main>
        <footer>
            <div class="line line1">
                <p class="line_top">Brasil</p>
            </div>
            <div class="line line2">
                <ul>
                    <li><a href="https://about.google/?utm_source=google-BR&utm_medium=referral&utm_campaign=hp-footer&fg=1">Sobre</a></li>
                    <li><a href="https://ads.google.com/intl/pt-BR_br/home/?subid=ww-ww-et-g-awa-a-g_hpafoot1_1!o2&utm_source=google.com&utm_medium=referral&utm_campaign=google_hpafooter&fg=1">Publicidade</a></li>
                    <li><a href="https://smallbusiness.withgoogle.com/intl/pt-BR_br/?subid=ww-ww-et-g-awa-a-g_hpbfoot1_1!o2&utm_source=google&utm_medium=ep&utm_campaign=google_hpbfooter&utm_content=google_hpbfooter&gmbsrc=ww-ww-et-gs-z-gmb-s-z-u~sb-g4sb_srvcs-u&c=BR#!/">Negócios</a></li>
                    <li><a href="https://www.google.com/search/howsearchworks/?fg=1">Como funciona a Pesquisa</a></li>
                </ul>
                <ul>
                    <li><a href="https://policies.google.com/privacy?hl=pt-BR&fg=1">Privacidade</a></li>
                    <li><a href="https://policies.google.com/terms?hl=pt-BR&fg=1">Termos</a></li>
                    <li><a href="https://www.google.com.br/preferences?hl=pt-BR&fg=1">Configurações</a></li>
                </ul>
            </div>
        </footer>
    </section>

    <div id="keyboard">
        <button onclick="appendToSearch('Q')">Q</button>
        <button onclick="appendToSearch('W')">W</button>
        <button onclick="appendToSearch('E')">E</button>
        <button onclick="appendToSearch('R')">R</button>
        <button onclick="appendToSearch('T')">T</button>
        <button onclick="appendToSearch('Y')">Y</button>
        <button onclick="appendToSearch('U')">U</button>
        <button onclick="appendToSearch('I')">I</button>
        <button onclick="appendToSearch('O')">O</button>
        <button onclick="appendToSearch('P')">P</button>
        <br>
        <button onclick="appendToSearch('A')">A</button>
        <button onclick="appendToSearch('S')">S</button>
        <button onclick="appendToSearch('D')">D</button>
        <button onclick="appendToSearch('F')">F</button>
        <button onclick="appendToSearch('G')">G</button>
        <button onclick="appendToSearch('H')">H</button>
        <button onclick="appendToSearch('J')">J</button>
        <button onclick="appendToSearch('K')">K</button>
        <button onclick="appendToSearch('L')">L</button>
        <br>
        <button onclick="appendToSearch('Z')">Z</button>
        <button onclick="appendToSearch('X')">X</button>
        <button onclick="appendToSearch('C')">C</button>
        <button onclick="appendToSearch('V')">V</button>
        <button onclick="appendToSearch('B')">B</button>
        <button onclick="appendToSearch('N')">N</button>
        <button onclick="appendToSearch('M')">M</button>
        <br>
        <button onclick="deleteLastChar()"><i class="fas fa-backspace"></i></button>
        <button onclick="appendToSearch(' ')">Space</button>
        <button onclick="submitSearch()"><i class="fas fa-check"></i></button>
        <button onclick="toggleKeyboard()"><i class="fas fa-times"></i></button>
    </div>
    <div class="button-arrow">
      <button class="arrow" onclick="back_toStart()">Volta aqui!</button>
    </div>

    <script>
        function toggleKeyboard() {
          var keyboard = document.getElementById("keyboard");
          keyboard.classList.toggle("visible");
        }

        function appendToSearch(char) {
          var searchInput = document.querySelector(".search");
          searchInput.value += char;
        }

        function deleteLastChar() {
          var searchInput = document.querySelector(".search");
          searchInput.value = searchInput.value.slice(0, -1);
        }

        function submitSearch() {
          var searchForm = document.querySelector("form");
          searchForm.submit();
        }

        function handleKeyDown(event) {
          if (event.keyCode === 13) {
            submitSearch();
          }
        }
    </script>
        <script>
          function back_toStart() {
              location.replace("/")
          }
          </script>
</body>
</html>
````

## File: public/demos/site-clonedesite/pesquisaporvoz.html
````html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pesquisa por Voz</title>
    <style>
        body {
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #f8f8f8;
            font-family: Arial, sans-serif;
        }
        
        .container {
            display: flex;
            flex-direction: column;
            align-items: center;
        }
        
        .icon {
            font-size: 48px;
            color: #4285F4;
            margin-bottom: 16px;
        }
        
        .text {
            font-size: 24px;
            color: #555555;
            margin-bottom: 16px;
        }
        
        .animation {
            width: 80px;
            height: 80px;
            border: 8px solid #4285F4;
            border-radius: 50%;
            animation: pulse 1s infinite ease-in-out;
        }
        
        @keyframes pulse {
            0% {
                transform: scale(0.8);
                opacity: 0.8;
            }
            50% {
                transform: scale(1);
                opacity: 1;
            }
            100% {
                transform: scale(0.8);
                opacity: 0.8;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <i class="icon">🎤</i>
        <p class="text">Pesquisando por voz...</p>
        <div class="animation"></div>
    </div>
</body>
</html>
````

## File: public/demos/site-clonedesite/README.md
````markdown
# Clone do Google
* Para construir essa landing page, iremos usar apenas HTML, CSS e JavaScript
* As imagens vão está dentro de Winrar
#
````

## File: public/demos/site-clonedesite/script.js
````javascript
const search = document.querySelector('.search');
const btn = document.querySelector('.btn');

function redirectToGoogleSearch() {
    const query = search.value.trim();
    if (!query) {
        return;
    }
    const url = 'https://www.google.com.br/search?q=' + encodeURIComponent(query);
    window.open(url, '_self');
}

btn.addEventListener('click', redirectToGoogleSearch);
search.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        redirectToGoogleSearch();
    }
});
````

## File: public/demos/site-clonedesite/style.css
````css
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'arial', sans-serif;
    list-style: none;
    text-decoration: none;
}
section{
    position: relative;
    width: 100%;
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
}
section header{
   position: absolute;
   top: 0;
   width: 100%;
   padding: 20px;
   display: flex;
   align-items: center;
   justify-content: flex-end;
}
section header ul{
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
}
section header ul li a{
    font-size: 13px;
    color: #111;
}
section header ul li a:hover{
    text-decoration: underline;
}
section header ul button{
    padding: 8px 14px;
    border-radius: 3px;
    background: #1a73e8;
    border: 0;
    outline: none;
    font-size: 14px;
    color: #fff;
    font-weight: 700;
    cursor: pointer;
    transition: all 0.3s ease-in-out;
}
section header ul button:hover{
    background: #3284ee;
}
.main{
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    width: 580px;
    margin-bottom: 200px;
}
.main .searchBox{
    position: relative;
    width: 100%;
    margin-top: 20px;
}
.main .button{
    margin-top: 30px;
}
.main .button button{
    margin: 0 5px;
    padding: 12px 20px;
    color: #555;
    font-size: 14px;
    outline: none;
    border-radius: 4px;
    border: 1px solid transparent;
    cursor: pointer;
}
.main .button button:hover{
    border: 1px solid #ccc;
}
.main .text{
    margin-top: 30px;
    font-size: 13px;
}
.main .text a{
    color: #1a0dab;
}
.main .text a:hover{
    text-decoration: underline;
}
footer{
    position: absolute;
    bottom: 0;
    left: 0;
    background: #f2f2f2;
    width: 100%;
    color: #555;
}
footer .line{
    padding: 15px 25px;
    border: 1px solid rgba(0,0,0,0.05);
}
footer .line_top{
    font-size: 14px;
}
footer .line.line2{
    display: flex;
    justify-content: space-between;
}
footer .line.line2 ul{
    display: flex;
}
footer .line.line2 ul li a{
    font-size: 14px;
    color: #5f6368;
    margin-right: 25px;
}
footer .line.line2 ul li a:hover{
    text-decoration: underline;
}
.searchBox {
    border: 1px solid lightgray;
    width: 600px;
    height: 45px;
    border-radius: 30px;
    display: flex;
    align-items: center;
    padding-left: 15px;
}
.searchBox:hover {
    box-shadow: 0px 0px 4px 0px #B5B5B5;
}
.searchBox i {
    font-size: 18px;
    color: gray;
    margin-right: 15px;
    cursor: pointer;
}
.searchBox input {
    flex-grow: 1;
    height: 30px;
    margin-right: 15px;
    font-size: 16px;
    border: none;
}
.searchBox input:focus {
    outline: none;
}
````

## File: public/demos/site-dashboard/styles/reset.css
````css
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,400;1,100;1,200;1,400&display=swap');
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;;
}
````

## File: public/demos/site-dashboard/styles/style.css
````css
#list-options {
    width: 100vw;
    max-width: 400px;
    margin: 5px 0 15px 25px;
    position: relative;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
}

#options {
    display: flex;
    flex-direction: column;
}

#options select {
    margin-top: 1.5px;
    border-radius: 10px;
    width: auto;
    font-size: 1vw;
}

.description {
    font-size: 1.3vw;
    font-variant: small-caps;
}

.genre-box {
    color: rgba(70, 0, 239, 1);
}

.score-box {
    color: rgba(157, 28, 209, 1);
}

.type-box {
    color: rgba(157, 28, 209, 1);
}

#genre-option {
    background-color: rgba(70, 0, 239, 0.65);
    border: 2px solid rgba(70, 0, 239, 1);
    color: #F5F5F5;
}

#score-option {
    background-color: rgba(157, 28, 209, 0.65);
    border: 2px solid rgba(157, 28, 209, 1);
    color: #F5F5F5;
}

#chart-box {
    margin: 0 15px 25px;
    background-color: rgba(213, 216, 219, 0.65);
    border-radius: 10px;
    border: 1.8px solid #333333;
    box-shadow: 0 0 7px rgba(0, 0, 0, 0.6);
}

#anime-data {
    width: 100%;
    max-width: calc(100% - 50px);
    height: auto;
    margin: 0 0 30px 25px;
    position: relative;
    display: grid;
    grid-template-columns: 225px 1fr 1fr 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 10px;
}

.info-boxes {
    width: 100%;
    height: auto;
    border-radius: 10px;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.6);
    padding: 10px 7px;
    background-color: rgba(213, 216, 219, 0.65);
    transition: all .5s ease-in-out;
}

#anime-image {
    height: 321px;
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row-start: 1;
    grid-row-end: 3;
    border-radius: 10px;
    box-shadow: 0 0 5px rgba(0, 0, 0, 0.6);
    background-size: cover;
    background-repeat: no-repeat;
    transition: all 0.5s ease;
}

#anime-title {
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 1;
    grid-row-end: 2;
}

#year-classification {
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row-start: 2;
    grid-row-end: 3;
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-template-rows: repeat(2, 1fr);
    gap: 10px;
}

#anime-classification {
    grid-column-start: 1;
    grid-column-end: 2;
    grid-row: 1 / 2;
    text-align: center;
    font-size: 35px;
    color: #FFFFFF;
}

#anime-year {
    grid-column-start: 2;
    grid-column-end: 3;
    grid-row: 1 / 2;
}

#anime-studio {
    grid-column-start: 1;
    grid-column-end: 3;
    grid-row: 2 / 3;
}

#anime-duration {
    grid-column-start: 3;
    grid-column-end: 4;
    grid-row-start: 1;
    grid-row-end: 2;
}

#anime-genre {
    grid-column-start: 3;
    grid-column-end: 4;
    grid-row-start: 2;
    grid-row-end: 3;
}

#anime-sinopse {
    height: 321px;
    grid-column-start: 4;
    grid-column-end: 6;
    grid-row-start: 1;
    grid-row-end: 3;
    overflow-y: scroll;
}

#name-anime {
    font-variant: small-caps;
}

@media (max-width: 840px) {
    #list-options {
        max-width: max-content;
        flex-direction: column;
        margin: 5px 10px;
    }
    #options {
        flex-direction: column;
    }

    #options select {
        font-size: .8em;
    }
    
    .description {
        font-size: 1em;
    }
    
    #anime-data {
        width: 100%;
        margin: 10px;
        display: flex;
        flex-direction: column;
    }
    
    #anime-image {
        width: 391.39px;
        height: 512px;
    }
    
    #anime-sinopse {
        height: auto;
    }

    #anime-data {
        max-width: fit-content;
    }
    
    .info-boxes {       
        font-size: 1em;
    }

}
````

## File: public/demos/site-dashboard/index.html
````html
<!doctype html>
<html lang="en">

<head>
  <title>PcoketScript - Dashboard</title>
  <!-- Required meta tags -->
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, shrink-to-fit=no">

  <!-- Bootstrap CSS v5.2.1 -->
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/css/bootstrap.min.css" rel="stylesheet"
    integrity="sha384-iYQeCzEYFbKjA/T2uDLTpkwGzCiq6soy8tYaI1GyVh/UjpbCx/TYkiZhlZB6+fzT" crossorigin="anonymous">

    <link rel="stylesheet" href="styles/reset.css">
    <link rel="stylesheet" href="styles/style.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css">
    <style>.buttonContainer button {
      background-color: rgba(126, 43, 194, 0.85);
      width: 100%;
      border: none;
      padding: 15px;
      color: rgba(255, 255, 255, 0.9);
      font-size: 15px;
      cursor: pointer;
      border-radius: 10px;
      box-shadow: 0 0 3px 1px rgba(126, 43, 194, 0.65);
  }
  
  .buttonContainer button:hover {
      opacity: 0.8;
  }
  
  .button-arrow {
      position: fixed;
      bottom: 0;
      left: 0;
      margin: 5px;
  }
  
  .button-arrow .arrow {
      background-color: indigo;
      opacity: 0.3;
      color: white;
      font-size: 30px;
      padding: 0 5px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
  }
  
  .button-arrow .arrow:hover {
      opacity: 1;
  }</style>

</head>

<body>
  <header>
    <nav class="navbar navbar-expand-lg bg-body-tertiary" style="background-color: #6610f2;">
        <div class="container-fluid" style="color: white;">
          <a class="navbar-brand" href="#"><span style="top: 5px; opacity: 0.8;">Pocket</span><span style="margin-top: 5px;">Script</span></a>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarScroll" aria-controls="navbarScroll" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarScroll">
            <ul class="navbar-nav me-auto my-2 my-lg-0 navbar-nav-scroll" style="--bs-scroll-height: 100px;">
              <li class="nav-item">
                <a class="nav-link active" aria-current="page" href="#">Home</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="#">Portfólio</a>
              </li>
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Serviços
                </a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href="../site-jogo/index.html">Jogo</a></li>
                  <li><a class="dropdown-item" href="../site-climetempoapi/index.html">Clima</a></li>
                  <li><a class="dropdown-item" href="../site-todolist/index.html">To Do List</a></li>
                  <li><a class="dropdown-item" href="../site-blog/index.html">Nosso Blog</a></li>
                  <li><a class="dropdown-item" href="../site-dashboard/index.html">Animes Populares</a></li>
                  <li><a class="dropdown-item" href="../site-clonedesite/index.html">Pegadinha</a></li>
                  <li><hr class="dropdown-divider"></li>
                  <li><a class="dropdown-item" href="../site-evento/index.html">Show Aespa</a></li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </nav>
  </header>
  <main>
    <div id="list-options">
        <div id="options">
            <small class="genre-box description">gênero</small>
            <select id="genre-option" onchange="atualizarGrafico();">
                <option value="todos">Todos</option>
                <option value="action">Ação</option>
                <option value="romance">Romance</option>
                <option value="adventure">Aventura</option>
                <option value="drama">Drama</option>
                <option value="suspense">Suspense</option>
            </select>
        </div>
        <div id="options" onchange="atualizarGrafico();">
            <small class="score-box description">ordenação</small>
            <select id="score-option">
                <option value="popularity">Popularidade</option>
                <option value="score">Pontuação</option>
            </select>
        </div>
    </div>
    <div id="chart-box">
        <canvas id="myChart" style="padding: 10px;"></canvas>
    </div>
    <div id="anime-data">
        <div id="anime-image">
        </div>
        <div id="anime-title" class="info-boxes">
            <small id="name-anime">nome</small><br>
            <span id="title-anime"></span>
        </div>
        <div id="year-classification">
            <div id="anime-classification" class="info-boxes">
                <span id="classification-anime"></span>
            </div>
            <div id="anime-year" class="info-boxes">
                <small id="name-anime">ano</small><br>
                <span id="year-anime"></span>
            </div>
            <div id="anime-studio" class="info-boxes">
                <small id="name-anime">estúdio</small><br>
                <span id="studio-anime"></span>
            </div>
        </div>
        <div id="anime-duration" class="info-boxes">
            <small id="name-anime">duração</small><br>
            <span id="duration-anime"></span>
        </div>
        <div id="anime-genre" class="info-boxes">
            <small id="name-anime">gênero(s)</small><br>
            <span id="genre-anime"></span>
        </div>
        <div id="anime-sinopse" class="info-boxes">
            <small id="name-anime">sinopse</small><br>
            <span id="sinopse-anime"></span>
        </div>
    </div>
  </main>
  <footer class="bg-light text-center text-white">
    <!-- Grid container -->
    <div class="container p-4 pb-0">
      <!-- Section: Social media -->
      <section class="mb-4">
  
        <!-- Twitter -->
        <a
          class="btn text-white btn-floating m-1"
          style="background-color: #55acee;"
          href="#!"
          role="button"
          ><i class="bi bi-twitter"></i></a>
  
        <!-- Instagram -->
        <a
          class="btn text-white btn-floating m-1"
          style="background-color: #ac2bac;"
          href="#!"
          role="button"
          ><i class="bi bi-instagram"></i></a>
        
        <!-- YouTube -->
        <a
            class="btn text-white btn-floating m-1"
            style="background-color: #FF0000;"
            href="#!"
            role="button"
            ><i class="bi bi-youtube"></i></a>
  
        <!-- TikTok -->
        <a
            class="btn text-white btn-floating m-1"
            style="background-color: #000000;"
            href="#!"
            role="button"
            ><i class="bi bi-tiktok"></i>
        </a>
        
        <!-- Github -->
        <a
          class="btn text-white btn-floating m-1"
          style="background-color: #333333;"
          href="#!"
          role="button"
          ><i class="bi bi-github"></i></a>
      </section>
      <!-- Section: Social media -->
    </div>
    <!-- Grid container -->
  
    <!-- Copyright -->
    <div class="text-center p-3" style="background-color: rgba(0, 0, 0, 0.2);">
      © 2023 Copyright:
      <a class="text-white" href="https://mdbootstrap.com/">PcoketScript</a>
    </div>
    <!-- Copyright -->
  </footer>

  <div class="button-arrow">
    <button class="arrow" onclick="back_toStart()">Volta aqui!</button>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.7/dist/chart.umd.min.js"></script>
  <!-- Bootstrap JavaScript Libraries -->
  <script src="https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.6/dist/umd/popper.min.js"
    integrity="sha384-oBqDVmMz9ATKxIep9tiCxS/Z9fNfEXiDAYTujMAeBAsjFuCZSmKbSSUnQlmh/jp3" crossorigin="anonymous">
  </script>

  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.1/dist/js/bootstrap.min.js"
    integrity="sha384-7VPbUDkoPSGFnVtYi0QogXtr74QeVeeIs99Qfg5YCF+TidwNdjvaKZX19NZ/e6oz" crossorigin="anonymous">
  </script>

  <script src="script.js"></script>
  <script>
    function back_toStart() {
        location.replace("/")
    }
    </script>
</body>

</html>
````

## File: public/demos/site-dashboard/script.js
````javascript
const animeList = [
    {
      anime: "Attack on Titan",
      dados: {
          genre: ["action", "drama", "suspense"],
          popularity: 3738467,
          score: 8.54,
          type: "Série de Série de TV",
          classification: 18,
          year: 2013,
          episodes: "88 episódios",
          studios: "Wit Studios",
          sinopse: "A história de Ataque dos Titãs gira em torno de uma humanidade que vem sendo exterminada por titãs. Porém alguns seres humanos estão dispostos a mudar história e formar um exército de ataque aos seres assassinos. É assim que entra Eren, nosso protagonista, que após ver sua mãe ser devorada por um titã, decide que não deixará nenhum deles vivo e buscará sua vingança completa.",
          link: "images/shingeki-no-kyojin-season1.jpg"
        }
    },
    {
      anime: "Death Note",
      dados: {
          genre: ["supernatural", "suspense"],
          popularity: 3707205,
          score: 8.62,
          type: "Série de TV",
          classification: 18,
          year: 2006,
          episodes: "37 episódios",
          studios: "Madhouse",
          sinopse: "Light Yagami é um genial estudante entediado com a vida que leva. Mas tudo está prestes a mudar. Light encontra um misterioso caderno chamado Death Note e descobre que com ele é possível matar quem quiser. O rapaz então decide varrer a escória da sociedade do planeta. Dotado de grande senso de justiça, ele começa a usar o caderno maldito para eliminar criminosos do mundo inteiro e começa a ganhar notoriedade na internet e nos demais meios de comunicação.",
        link: "images/death-note.jpg"
    }
    },
    {
      anime: "Fullmetal Alchemist: Brotherhood",
      dados: {
          genre: ["action", "adventure", "drama", "fantasy"],
          popularity: 3171382,
          score: 9.1,
          type: "Série de TV",
          classification:16,
          year:2009,
          episodes:"64 episódios",
          studios: "Bones",
          sinopse: "Depois de perderem sua mãe, Alphonse e Edward Elric tentam trazê-la de volta usando uma técnica de alquimia proíbida. Contudo, o princípio básico da alquimia é a ‘troca equivalente’, e tentar ressucitar alguém custa muito alto. Ed perde sua perna, e Al perde seu corpo. Ed consegue selar a alma de Al dentro de uma grande armadura metálica, dando em troca seu braço. Anos depois, Ed (com dois membros de metal) e Al (ainda preso na armadura) deixam a sua cidade natal.Ed, que possui um talento nato para a alquimia, se torna um alquimista com certificado nacional, e logo passa a ser chamado de ‘full metal alchemist’. Mas o verdadeiro objetivo dos irmãos é encontrar a pedra filosofal, na esperança de recuperarem os seus corpos originais. Logo eles descobrem que essa mística pedra, que pode nem existir, é visada não só por eles, mas como muitas outras pessoas também.",
          link: "images/fullmetal-alchemist-brotherhood.jpg"
        }
    },
    {
      anime: "One Punch Man",
      dados: {
          genre: ["action", "comedy"],
          popularity: 3053695,
          score: 8.5,
          type: "Série de TV",
          classification: 16,
          year: 2015,
          episodes: "12 episódios",
          studios: "Madhouse",
          sinopse: "Saitama se tornou um herói por hobbie. Após três anos de um treinamento “especial”, ele se tornou tão forte que é praticamente invencível. Na verdade, ele é forte demais! Até mesmo o mais poderoso dos inimigos é derrotado em um soco só, mas, com uma vida sem desafios, ele sofre com o tédio e a depressão… Mesmo perdendo a sua paixão pelo heroísmo junto ao seu cabelo, ele ainda é confrontado por inimigos diariamente. Por quanto tempo ele ainda conseguirá seguir este caminho?",
          link: "images/one-punch-man.jpg"        
        }
    },
    {
      anime: "Sword Art Online",
      dados: {
          genre: ["action", "adventure", "fantasy", "romance"],
          popularity: 2948123,
          score: 7.2,
          type: "Série de TV",
          classification: 14,
          year: 2012,
          episodes: "25 episódios",
          studios: "A-1 Picture",
          sinopse: "Escapar é impossível até o jogo ser completado, um game over significa uma verdadeira morte. Sem saber a verdade da misteriosa nova geração do RPG, Sword Art Online, aproximadamente 10 mil jogadores logaram juntos, abrindo as cortinas para essa cruel batalha mortal. Jogando sozinho, o protagonista Kirito imediatamente aceitou a verdade desse RPG, e no mundo do jogo, em um castelo flutuante gigante chamado Aincrad, ele se distinguiu como um jogador solitário. Buscando completar o jogo alcançando o andar mais alto, Kirito arriscadamente continua sozinho. Por causa de um convite agressivo de uma guerreira e especialista em esgrima, Asuna, ele se juntou a ela. Esse encontro trouxe uma oportunidade para chamar pelo destinado Kirito.",
          link:"images/sword-art-online.jpg"
        }
    },
    {
      anime: "My Hero Academia",
      dados: {
          genre: ["action"],
          popularity: 2877907,
          score: 7.89,
          type: "Série de TV",
          classification: 14,
          year: 2016,
          episodes: "13 episódios",
          studios: "Bones",
          sinopse: "Por toda a sua vida, Izuku sonhou ser um herói — um objetivo ambicioso para qualquer um, mas especialmente desafiador para um garoto sem superpoderes. Isso mesmo: em um mundo onde 80% da população tem algum tipo de Dom especial, Izuku teve a má sorte de nascer completamente normal. Mas isso não vai impedi-lo de se matricular em uma das academias de herois mais prestigiosas do mundo.",
          link: "images/boku-no-hero-academia-season1.jpg"
        }
    },
    {
      anime: "Demon Slayer: Kimetsu no Yaiba",
      dados: {
          genre: ["action", "fantasy"],
          popularity: 2800619,
          score: 8.51,
          type: "Série de TV",
          classification: 16,
          year: 2019,
          episodes: "26 episódios",
          studios: "Ufotable",
          sinopse: "Japão, era Taisho. Tanjiro, um bondoso jovem que ganha a vida vendendo carvão, descobre que sua família foi massacrada por um demônio. E pra piorar, Nezuko, sua irmã mais nova e única sobrevivente, também foi transformada num demônio. Arrasado com esta sombria realidade, Tanjiro decide se tornar um matador de demônios para fazer sua irmã voltar a ser humana, e para matar o demônio que matou sua família. Um triste conto sobre dois irmãos, onde os destinos dos humanos e dos demônios se entrelaçam, começa agora.",
          link: "images/kimestu-no-yaiba.jpg"
        }
    },
    {
      anime: "Naruto",
      dados: {
          genre: ["action", "adventure", "fantasy", "romance"],
          popularity: 2712968,
          score: 7.98,
          type: "Série de TV",
          classification:14,
          year:2002,
          episodes:"220 episódios",
          studios:"Pierrot",
          sinopse: "Doze anos antes do início da série, um monstro conhecido como Raposa de Nove Caudas (Kyuubi) atacou a aldeia de Konoha, destruindo grande parte da aldeia e tirando muitas vidas. O líder da aldeia, o quarto Hokage, sacrificou a sua vida para selá-la em um recém-nascido, Naruto Uzumaki. Órfão por causa do ataque, Naruto sempre é evitado pelos moradores, que por medo e raiva, veem-no como o próprio Nove Caudas. Com sua sede por reconhecimento, Naruto jura que um dia se tornará o maior Hokage da aldeia.",
          link: "images/naruto.jpg"
        }
    },
    {
      anime: "Tokyo Ghoul",
      dados: {
          genre: ["action", "fantasy", "horror"],
          popularity: 2695500,
          score: 7.79,
          type: "Série de TV",
          classification:18,
          year:2012,
          episodes:"12 episódios",
          studios:"Pierrot",
          sinopse: "Estranhos assassinatos começam a acontecer em Tokyo. Devido a evidência líquida nos casos, a polícia concluiu que os ataques são resultados de uma criatura que se alimenta de outros seres, um “ghoul” do tipo “eater”. Dois amigos de faculdade, Kaneki e Hide, criam a teoria de que os ghouls estão imitando os humanos, por isso nunca são vistos ou capturados. Eles nem imaginam que essa teoria pode ser verdade e a coisa sairá do controle, pois Kaneki acaba se envolvendo, sem saber, com uma dessas criaturas, que ao atacar o garoto acaba morrendo acidentalmente, mas o deixa seriamente ferido e a ponto de morrer. A única salvação? Um transplante envolvendo a própria criatura, mas que poderá trazer consequências terríveis para Kaneki. O que acontecerá a partir de agora?",
          link: "images/tokyo-ghoul.jpg"
        }
    },
    {
      anime: "Hunter x Hunter (2011)",
      dados: {
          genre: ["action", "adventure", "fantasy"],
          popularity: 2651528,
          score: 9.04,
          type: "Série de TV",
          classification:14,
          year:2011,
          episodes:"148 episódios",
          studios:"Madhouse",
          sinopse: "Gon Freecss, um garoto de doze anos, um dia descobre que seu pai, que supostamente estava morto, estava vivo e bem. Seu Pai, Ging, é um Hunter, um membro de elite da sociedade com uma licença para ir a qualquer lugar ou fazer qualquer coisa. Gon, determinado a seguir os passos de seu pai, decide fazer o exame para Hunter, e um dia encontrar seu pai para provar a si mesmo como um caçador em seu próprio direito. Mas, no caminho, ele descobre que existe muito mais para se tornar um caçador, e os desafios que ele enfrentará são considerados os mais difíceis do mundo.",
          link: "images/hunter-x-hunter.jpg"
        }
    },
    {
      anime: "Your Name.",
      dados: {
          genre: ["drama", "supernatural"],
          popularity: 2592651,
          score: 8.85,
          type: "Filmes",
          classification:14,
          year:2016,
          episodes:"1h 46min",
          studios:"CoMix Wave Films",
          sinopse: "Mitsuha é uma estudante que vive em uma pequena cidade nas montanhas. Apesar de sua vida tranquila, ela sempre se sentiu atraída pelo cotidiano das grandes cidades. Um dia, Mitsuha tem um sonho estranho em que se torna um garoto. No sonho, ela acorda em um quarto que não é dela, tem amigos que nunca viu e passeia por Tóquio. E assim aproveita ao máximo seu dia na cidade grande, onde ela adoraria viver.",
          link: "images/kimi-no-na-wa.jpg"
        }
    },
    {
      anime: "Attack on Titan Season 2",
      dados: {
          genre: ["action", "drama", "suspense"],
          popularity: 2562103,
          score: 8.5,
          type: "Série de TV",
          classification: 18,
          year:2017,
          episodes:"12 episódios",
          studios:"Wit House",
          sinopse:"A história de Ataque dos Titãs gira em torno de uma humanidade que vem sendo exterminada por titãs. Porém alguns seres humanos estão dispostos a mudar história e formar um exército de ataque aos seres assassinos. É assim que entra Eren, nosso protagonista, que após ver sua mãe ser devorada por um titã, decide que não deixará nenhum deles vivo e buscará sua vingança completa",
          link: "images/shingeki-no-kyojin-season2.jpg"
      }
    },
    {
      anime: "Steins;Gate",
      dados: {
          genre: ["drama", "sci-fi", "suspense"],
          popularity: 2436561,
          score: 9.07,
          type: "Série de TV",
          classification:16,
          year:2011,
          episodes:"24 episódios",
          studios:"White Fox",
          sinopse: "Steins;Gate se passa no Verão de 2010, aproximadamente um ano após os acontecimentos que tiveram lugar em Chaos;Head, em Akihabara. Steins;Gate é sobre um grupo de amigos que personalizaram seu microondas num dispositivo que pode enviar mensagens de texto para o passado. Como eles realizam experiências diferentes, uma organização chamada Sern que vem a fazer sua própria pesquisa sobre viagem no tempo descobre sobre o grupo e agora os personagens têm de encontrar uma maneira de não serem capturados.",
          link: "images/steins-gate.jpg"
      }
    },
    {
      anime: "My Hero Academia Season 2",
      dados: {
          genre: ["action"],
          popularity: 2407160,
          score: 8.11,
          type: "Série de TV",
          classification: 14,
          year:2017,
          episodes:"12 episódios",
          studios:"Bones",
          sinopse:"Por toda a sua vida, Izuku sonhou ser um herói — um objetivo ambicioso para qualquer um, mas especialmente desafiador para um garoto sem superpoderes. Isso mesmo: em um mundo onde 80% da população tem algum tipo de Dom especial, Izuku teve a má sorte de nascer completamente normal. Mas isso não vai impedi-lo de se matricular em uma das academias de herois mais prestigiosas do mundo.",
          link: "images/boku-no-hero-academia-season2.jpg"
      }
    },
    {
      anime: "Naruto Shippuden",
      dados: {
          genre: ["action", "adventure", "fantasy"],
          popularity: 2344977,
          score: 8.26,
          type: "Série de TV",
          classification:14,
          year:2007,
          episodes:"500 episódios",
          studios:"Pierrot",
          sinopse:"Naruto Shippuuden ocorre 2 anos e meio após Naruto ter ficado para treinar com Jiraiya. Após seu retorno, Naruto descobre que seus amigos shinobi’s o superaram na classificação, e ele caiu para trás. No entanto, com apenas 6 meses para resgatar Sasuke, Naruto tem de enfrentar inimigos ainda mais perigosos. O plano da Akatsuki se revela lentamente e os perigos surgem mais do que nunca!",
          link: "images/naruto-shippuden.jpg"
      }
    },
    {
      anime: "No Game, No Life",
      dados: {
          genre: ["comedy", "fantasy", "ecchi"],
          popularity: 2302935,
          score: 8.08,
          type: "Série de TV",
          classification:14,
          year:2014,
          episodes:"12 episódios",
          studios:"Madhouse",
          sinopse:"A história gira em torno do garoto Sora e da garota Shiro, dois irmãos que carregam a reputação de serem NEETs brilhantes (ou seja, dois garotos que não estudam, não trabalham, não fazem nada da vida, só ficam na frente do computador). Os dois hikikomoris são gamers conhecidos por toda a internet pelos seus feitos brilhantes, enquanto encaram a vida real apenas como um jogo chato, defeituoso… Bem, um dia eles são “convidados” por um garoto chamado de Deus para uma espécie de mundo alternativo onde tudo é decidido na base dos jogos: aqueles que vencem recebem a propriedade de tudo e com isso a humanidade estará livre de guerras, mas próxima do colapso. Agora resta saber se Sora e Shiro serão capazes de ”vencer” esse jogo também para evitar que o mundo acabe. O desafio está aceito.",
          link: "images/no-game-no-life.jpg"
      }
    },
    {
      anime: "Jujutsu Kaisen",
      dados: {
        genre: ["action", "fantasy"],
        popularity: 2245997,
        score: 8.64,
        type: "Série de TV",
   classification:16,
	   year:2020,
	   episodes:"24 episódios",
         studios:"Mappa",
         sinopse:"Jujutsu Kaisen Yuji é um gênio do atletismo, mas não tem interesse algum em ficar correndo em círculos. Ele é feliz como membro no Clube de Estudo de Fenômenos Psíquicos. Apesar de estar no clube apenas por diversão, tudo fica sério quando um espírito de verdade aparece na escola! A vida está prestes a se tornar muito interessante na Escola Sugisawa.",
         link: "images/jujustu-kaisen.jpg"
      }
    },
    {
      anime: "Attack on Titan Season 3",
      dados: {
        genre: ["action", "drama"],
        popularity: 2207624,
        score: 8.62,
        type: "Série de TV",
   	  classification:18,
	  year:2018,
	  episodes:"12 episódios",
        studios: "Wit Studios",
        sinopse:"A história de Ataque dos Titãs gira em torno de uma humanidade que vem sendo exterminada por titãs. Porém alguns seres humanos estão dispostos a mudar história e formar um exército de ataque aos seres assassinos. É assim que entra Eren, nosso protagonista, que após ver sua mãe ser devorada por um titã, decide que não deixará nenhum deles vivo e buscará sua vingança completa.",
        link: "images/shingeki-no-kyojin-season3.jpg"
      }
    },
    {
      anime: "A Silent Voice",
      dados: {
        genre: ["drama"],
        popularity: 2188997,
        score: 8.94,
        type: "Filmes",
 	   classification:14,
	   year:2016,
	   episodes:"2h 10min",
         studios:"Kyoto Animation",
         sinopse:"As a wild youth, elementary school student Shouya Ishida sought to beat boredom in the cruelest ways. When the deaf Shouko Nishimiya transfers into his class, Shouya and the rest of his class thoughtlessly bully her for fun. However, when her mother notifies the school, he is singled out and blamed for everything done to her. With Shouko transferring out of the school, Shouya is left at the mercy of his classmates. He is heartlessly ostracized all throughout elementary and middle school, while teachers turn a blind eye.",
         link: "images/a-silent-voice.jpg"
      }
    },
    {
      anime: "One Piece",
      dados: {
        genre: ["action", "adventure", "fantasy"],
        popularity: 2164293,
        score: 8.69,
        type: "Série de TV",
        classification:14,
        year:1999,
	  episodes:"+900 episódios",
         studios:"Toei Animations",
         sinopse:"Houve um homem que conquistou tudo aquilo que o mundo tinha a oferecer, o lendário Rei dos Piratas, Gold Roger. Capturado e condenado à execução pelo Governo Mundial, suas últimas palavras lançaram legiões aos mares. “Meu tesouro? Se quiserem, podem pegá-lo. Procurem-no! Ele contém tudo que este mundo pode oferecer!”. Foi a revelação do maior tesouro, o One Piece, cobiçado por homens de todo o mundo, sonhando com fama e riqueza imensuráveis… Assim começou a Grande Era dos Piratas!",
         link: "images/one-piece.jpg"
      }
    },
    {
      anime: "Code Geass: Lelouch of the Rebellion",
      dados: {
        genre: ["action", "drama", "sci-fi"],
        popularity: 2148665,
        score: 8.7,
        type: "Série de TV",
        classification:16,
        year:2006,
        episodes:"25 episódios",
        studios:"Sunrise",
        sinopse:"A história ocorre a partir do ano de 2010. Na pífia introdução da série vemos Britania, um império colonialista, tomar conta do Japão por meio da força, usando mechas de nome Nightmare Frames, arma para o qual o Japão não estava preparado. Vencidos, os japoneses são designados “11”, uma nova área sob controle de Britania. Ao mesmo tempo, somos apresentados a Lelouch Lamperouge e Suzaku Kururugi, ainda duas crianças. O primeiro jura destruir Britania a qualquer custo.",
        link: "images/code-gass.jpg"
      }
    },
    {
      anime: "Toradora!",
      dados: {
        genre: ["drama", "romance"],
        popularity: 2118641,
        score: 8.08,
        type: "Série de TV",
 	   classification:14,
	    year:2008,
	    episodes:"25 episódios",
          studios:"JS Staff",
          sinopse:"Ryuuji Takasu é um jovem que vive com a vergonha de ser confundido por um delinquente por ter um olhar maligno herdado de seu pai mas, na verdade, ele é apenas um garoto educado com mania de limpeza. No primeiro dia de aula Ryuuji se encontra com a temida palmtop Taiga, uma garota baixinha e extremamente mau-humorada. Devido a uma confusão entre as bolsas na sala, Taiga coloca uma carta de amor por engano na bolsa de Ryuuji e, assim, ele descobre que ela está apaixonada pelo seu melhor amigo Yuusaku Kitamura. Da mesma forma, Taiga descobre que Ryuuji está apaixonado pela melhor amiga dela, Minori Kushieda. À medida que eles vão se conhecendo, eles viram amigos que ajudam um ao outro a alcançar seus objetivos que é o de declarar seu amor para seus respectivos melhores amigos.",
          link: "images/toradora.jpg"
      }
    },
    {
      anime: "Your Lie in April",
      dados: {
        genre: ["drama", "romance"],
        popularity: 2108629,
        score: 8.65,
        type: "Série de TV",
 	   classification:14,
	   year:2014,
	   episodes:"22 episódios",
         studios:"A-1 Picture",
         sinopse:"Your Lie in April Baseado no premiado mangá Shigatsu wa Kimi no Uso, de Naoshi Arakawa, a série é sobre um pianista prodígio que se torna incapaz de tocar após o trauma de perder sua amada mãe e professora. Com isso arrancado dele, a vida de Kousei Arima se torna monótona e sem brilho. Um dia, Kousei é apresentado a uma violinista chamada Kaori Miyazono. Apesar da péssima primeira impressão que Kaori causa, sua música encanta completamente o rapaz. Livre, poderosa e apaixonada, a performance audaciosa de Kaori traz de volta a Kousei a luz da vida. Reunidos pela música, poderão as sinceras notas do violino da garota fazer com que o rapaz volte a tocar piano?",
         link: "images/your-lie-in-april.jpg"
      }
    },
    {
      anime: "Attack on Titan Season 3 Part 2",
      dados: {
        genre: ["action", "drama"],
        popularity: 2098954,
        score: 9.06,
        type: "Série de TV",
  	  classification:16,
	  year:2019,
	  episodes:"10 episódios",
        studios:"Wit Studios",
        sinopse:"A história de Ataque dos Titãs gira em torno de uma humanidade que vem sendo exterminada por titãs. Porém alguns seres humanos estão dispostos a mudar história e formar um exército de ataque aos seres assassinos. É assim que entra Eren, nosso protagonista, que após ver sua mãe ser devorada por um titã, decide que não deixará nenhum deles vivo e buscará sua vingança completa.",
        link: "images/shingeki-no-kyojin-season3-part2.jpg"
      }
    },
    {
      anime: "Re:ZERO -Starting Life in Another World-",
      dados: {
        genre: ["drama", "fantasy", "suspense"],
        popularity: 2088480,
        score: 8.23,
        type: "Série de TV",
 	  classification:16,
	  year:2016,
	  episodes:"25 episódios",
        studios:"White Fox",
        sinopse:"When Subaru Natsuki leaves the convenience store, the last thing he expects is to be wrenched from his everyday life and dropped into a fantasy world. Things are not looking good for the bewildered teenager; however, not long after his arrival, he is attacked by some thugs. Armed with only a bag of groceries and a now useless cell phone, he is quickly beaten to a pulp. Fortunately, a mysterious beauty named Satella, in hot pursuit after the one who stole her insignia, happens upon Subaru and saves him. In order to thank the honest and kindhearted girl, Subaru offers to help in her search, and later that night, he even finds the whereabouts of that which she seeks. But unbeknownst to them, a much darker force stalks the pair from the shadows, and just minutes after locating the insignia, Subaru and Satella are brutally murdered.",
        link: "images/rezero.jpg"
      }
    },
    {
      anime: "My Hero Academia Season 3",
      dados: {
        genre: ["action"],
        popularity: 2082318,
        score: 8.04,
        type: "Série de TV",
 	   classification:14,
	    year:2018,
	    episodes:"25 episódios",
          studios:"Bones",
          sinopse:"Por toda a sua vida, Izuku sonhou ser um herói — um objetivo ambicioso para qualquer um, mas especialmente desafiador para um garoto sem superpoderes. Isso mesmo: em um mundo onde 80% da população tem algum tipo de Dom especial, Izuku teve a má sorte de nascer completamente normal. Mas isso não vai impedi-lo de se matricular em uma das academias de herois mais prestigiosas do mundo.",
          link: "images/boku-no-hero-academia-season3.jpg"
      }
    },
    {
      anime: "Noragami",
      dados: {
        genre: ["action", "fantasy"],
        popularity: 2076461,
        score: 7.95,
        type: "Série de TV",
        classification:14,
	    year:2014,
	    episodes:"12 episódios",
          studios:"Bones",
          sinopse:"A história começa por Yato, um deus menor cujo sonho é ter milhões de seguidores. Infelizmente, seu sonho está longe de se tornar realidade, visto que sequer tem um santuário dedicado ao seu nome e se encontra sem nenhum Instrumento Divino, depois que seu último se demitiu após 3 meses de parceria. Neste cenário, Yato se depara com Hiyori, uma garota que secretamente é fã de artes marciais. Em seu primeiro encontro com ela, Yato é “salvo” quando Hiyori impede que ele seja atingindo por um caminhão, mas ela é atingida em seu lugar. A partir desse momento, Hiyori se encontra entre dois mundos. O que acontecerá?",
          link: "images/noragami.jpg"
      }
    },
    {
      anime: "Angel Beats!",
      dados: {
        genre: ["drama", "supernatural"],
        popularity: 2008477,
        score: 8.06,
        type: "Série de TV",
        classification:18,
	    year:2010,
	    episodes:"13 episódios",
          studios:"P.A Works",
          sinopse:"Death is one of many mysteries that has left humanity in the dark since the dawn of time. However, the burning question of what happens to the soul after one dies is soon answered to 17-year-old Yuzuru Otonashi. Waking up with no previous memories in a dimension between life and death, he discovers the unsettling truth of the afterlife.",
          link: "images/angel-beats.jpg"
      }
    },
    {
      anime: "Akame ga Kill!",
      dados: {
        genre: ["action", "fantasy"],
        popularity: 1995006,
        score: 7.47,
        type: "Série de TV",
        classification:18,
	    year:2014,
	    episodes:"24 episódios",
          studios:"White Fox",
          sinopse:"A história gira em torno de Tatsumi, um guerreiro caipira que vai a capital para ingressar no exército, mas que por forças maiores, acaba se unindo há um grupo de assassinos, night raid, que busca trazer justiça as frutas podres na capital do império.",
          link: "images/akame-ga-kill.jpg"
      }
    },
    {
      anime: "ERASED",
      dados: {
        genre: ["mistery", "supernatural", "suspense"],
        popularity: 1990923,
        score: 8.31,
        type: "Série de TV",
        classification:16,
        year:2016,
	    episodes:"12 episódios",
          studios:"A-1 Pictures",
          sinopse:"O mangaká novato Satoru Fujinuma é atormentado pelo seu medo de se expressar. Entretanto, ele possui um talento sobrenatural de ser forçado a evitar mortes e catástrofes ao ser enviado de volta no tempo antes da ocorrência do acidente, se repetindo até que o acidente seja impedido. Um dia, ele se envolve em um acidente que ele mesmo é enquadrado como um assassino. Desesperado para salvar a vítima, ele volta no tempo só para encontrar a si mesmo como um aluno do primário, um mês antes de sua colega de classe Kayo Hinadzuki desaparecer.",
          link: "images/erased.jpg"
      }
    }
]

function atualizarGrafico() {
    const selectGenero = document.getElementById('genre-option');
    const selectedGenre = selectGenero.value;
  
    const selectOrdenacao = document.getElementById('score-option');
    const selectedOrdenacao = selectOrdenacao.value;
  
    let animesFiltrados = [];
    
    if (selectedGenre == 'todos') {
      animesFiltrados = animeList;
    } else {
      animesFiltrados = animeList.filter(anime => anime.dados.genre.includes(selectedGenre));
    }
    
    // Ordenar animes por popularidade ou pontuaction
    if (selectedOrdenacao == 'popularity') {
      animesFiltrados.sort((a, b) => b.dados.popularity - a.dados.popularity);
    } else if (selectedOrdenacao == 'score') {
      animesFiltrados.sort((a, b) => b.dados.score - a.dados.score);
    }
    
    // Chame a função para plotar o gráfico com os animes filtrados
    plotarGrafico(animesFiltrados);
}
  
let meuGrafico; // Variável global para armazenar a instância do gráfico
  
function plotarGrafico(animesFiltrados) {
    const labels = animesFiltrados.map(anime => anime.anime);
    let data;
  
    const selectOrdenacao = document.getElementById('score-option');
    const selectedOrdenacao = selectOrdenacao.value;
  
    if (selectedOrdenacao == 'popularity') {
      data = animesFiltrados.map(anime => anime.dados.popularity);
    } else if (selectedOrdenacao == 'score') {
      data = animesFiltrados.map(anime => anime.dados.score);
    }
  
    const ctx = document.getElementById('myChart').getContext('2d');
  
    if (meuGrafico) {
      meuGrafico.destroy();
    }
  
    meuGrafico = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: selectedOrdenacao == 'popularity' ? 'Popularidade' : 'Pontuação',
          data: data,
          backgroundColor: 'rgba(70, 0, 239, 0.2)',
          borderColor: 'rgba(70, 0, 239, 1)',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true
          }
        },
        onClick: (event, elements) => {
          if (elements.length > 0) {
            const index = elements[0].index;
            const animeSelecionado = animesFiltrados[index];
            // Chame a função que trata o clique na barra passando o anime selecionado
            handleBarClick(animeSelecionado);
          }
        }
      }
    });
}
  
atualizarGrafico();
  
function handleBarClick(anime) {
    let nomeAnime = anime.anime;
    let yearAnime = anime.dados.year;
    let generoAnime = anime.dados.genre;
    let studioAnime = anime.dados.studios;
    let classificationAnime = anime.dados.classification;
    let durationAnime = anime.dados.episodes;
    let urlImg = anime.dados.link;
    let sinopseAnime = anime.dados.sinopse;
    
    const animeTitle = document.getElementById('title-anime');
    animeTitle.innerHTML = nomeAnime;

    const animeImage = document.getElementById('anime-image');
    animeImage.style.backgroundImage = `url(${urlImg})`;

    const animeClassification = document.getElementById('classification-anime');
    const divClassification = document.getElementById('anime-classification');
    animeClassification.innerHTML = classificationAnime;
    if (classificationAnime == 14) {
        divClassification.style.backgroundColor = '#FF8C00';
    }
    else if (classificationAnime == 16) {
        divClassification.style.backgroundColor = '#FF0000';
    } else if (classificationAnime == 18) {
        divClassification.style.backgroundColor = '#000000';
    }

    const animeYear = document.getElementById('year-anime');
    animeYear.innerHTML = yearAnime;

    const animeGenero = document.getElementById('genre-anime');
    animeGenero.innerHTML = generoAnime;

    const animeStudio = document.getElementById('studio-anime');
    animeStudio.innerHTML = studioAnime;

    const animeDuration = document.getElementById('duration-anime');
    animeDuration.innerHTML = durationAnime;

    const animeSinopse = document.getElementById('sinopse-anime');
    animeSinopse.innerHTML = sinopseAnime;
}
````

## File: public/demos/site-evento/index.html
````html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Aespa Brazil 2022</title>

    <!--custom css link-->
    <link rel="stylesheet" type="text/css" href="style.css">
    <link rel="stylesheet" href="https://unpkg.com/boxicons@latest/css/boxicons.min.css">
    <style>
        .buttonContainer button {
    background-color: rgba(126, 43, 194, 0.85);
    width: 100%;
    border: none;
    padding: 15px;
    color: rgba(255, 255, 255, 0.9);
    font-size: 15px;
    cursor: pointer;
    border-radius: 10px;
    box-shadow: 0 0 3px 1px rgba(126, 43, 194, 0.65);
}

.buttonContainer button:hover {
    opacity: 0.8;
}

.button-arrow {
    position: fixed;
    bottom: 0;
    left: 0;
    margin: 5px;
}

.button-arrow .arrow {
    background-color: indigo;
    opacity: 0.3;
    color: white;
    font-size: 30px;
    padding: 0 5px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.button-arrow .arrow:hover {
    opacity: 1;
}
    </style>


</head>
<body>

<!--header-->
<header>
    <a href="#" class="logo">Pocket<span>Script</span></a>

    <ul class="navlist">
        <li><a href="#home" class="active">Home</a></li>
        <li><a href="#about" >Aespa</a></li>
        <li><a href="#service">Ingressos</a></li>
        <li><a href="#portfolio">Lançamentos</a></li>
        <li><a href="#contact">Contato</a></li>
    </ul>

    <div class="bx bx-menu" id="menu-icon">

    </div>
</header>

    <!--home section-->

    <section class="home" id="home">
        
        <div class="home-text">
            <div class="slide">
                <span class="one">Hello</span>
                <span class="two">My's.</span>
            </div>

            <h1><img src="fotos1/02.webp" alt=""></h1>
            <h3>Coming <span>Soon</span></h3>

            <p id="demo"></p>
               
    </section>

    
       <!--about section-->

    <section class="about" id="about">
        
        <div class="about-img">
            <img src="fotos1/aespa02.jpg" alt="aespa2">
        </div>

        <div class="about-text">
            <h2>Aespa;</span></h2>
            <h4>Conheça o GirlGroup mais popular da quarta geração!</h4>
            <p>"Desde sua estréia, no dia 26 de outubro de 2020, aespa se tornou um dos grupos mais promissores da quarta geração do K-pop, que engloba aqueles lançados após 2018. As quatro membros — Karina, Giselle, Winter e NingNing — são administradas pela SM Entertainment, uma das grandes empresas musicais da Coreia do Sul. De forma inovadora, o conceito do aespa é criar “um mundo futuro que centra-se em celebridades e avatares e transcende as fronteiras entre o real e o virtual”, segundo o fundador da SM Entertainment, Lee Soo-Man. Cada integrante possui o próprio alter ego virtual, que aparece em videoclipes e em atividades promocionais do grupo."</p>

            <a href="#portfolio" class="bnt">Saiba Mais</a>
        </div>

    </section>    
    
<!--service section design-->

    <section class="service" id="service">
        <div class="main-text">
            <p>Ingressos</p>
            <h2>Setores e Preços!</h2>
        </div>

        <div class="services-content">
            <div class="box">
                <div class="s-icons"> 
                <i class='bx bx-credit-card'></i>
                </div>

                <h3>Pista Premium</h3>
                <p>Inteira: R$ 940,00</p>
                <P>Meia: R$ 470,00</P>
                <a href="#contact" class="read">Compre!</a>

            </div>

            <div class="box">
                <div class="s-icons"> 
                    <i class='bx bx-money'></i>
                </div>

                <h3>Pista</h3>
                <p>Inteira: R$ 490,00</p>
                <p>Meia: R$ 245,00</p>
                <a href="#contact" class="read">Compre!</a>

            </div>

            <div class="box">
                <div class="s-icons"> 
                    <i class='bx bx-credit-card'></i>
                </div>

                <h3>Camarote</h3>
                <p>Inteira: R$840,00</p>
                <p>Meia: R$ 420,00</p>
                <a href="#contact" class="read">Compre!</a>

            </div>
        </div>
    </section>


    <!--Albuns section-->
    <section class="portfolio " id="portfolio">
        <div class="main-text">
            <p>Albuns</p>
            <h2>Ultimos Lançamentos</h2>
        </div>

        <div class="portfolio-content">


            <div class="row">
                <img src="fotos1/nextlevel.png" alt="aespa_sevage">
                <div class="layer">
                    <h5>Next Level</h5>
                    <p>2021, Dance e Hiphop</p>
                    <a href="https://www.youtube.com/watch?v=4TWR90KJl84" target="_blank" rel="noopener noreferrer"><i class='bx bx-link-external'></i></a>
                </div>
            </div>

            <div class="row">
                <img src="fotos1/sevage.jpg" alt="aespa_sevage">
                <div class="layer">
                    <h5>Sevage</h5>
                    <p>Single do primeiro mini album do grupo, é um electropop futurístico</p>
                    <a href="https://www.youtube.com/watch?v=WPdWvnAAurg" target="_blank" rel="noopener noreferrer"><i class='bx bx-link-external'></i></a>
                </div>
            </div>

            <div class="row">
                <img src="fotos1/girls.jpg" alt="aespa_sevage">
                <div class="layer">
                    <h5>Girls</h5>
                    <p>2022, Single do segundo MiniAlbum do grupo</p>
                    <a href="https://www.youtube.com/watch?v=dYRITmpFbJ4" target="_blank" rel="noopener noreferrer"><i class='bx bx-link-external'></i></a>
                </div>
            </div>


            <div class="row">
                <img src="fotos1/aemyworld.jpg" alt="aespa_sevage">
                <div class="layer">
                    <h5>Spicy</h5>
                    <p>Lançamento mais recente, 2023, e single do primeiro full album</p>
                    <a href="https://www.youtube.com/watch?v=Os_heh8vPfs" target="_blank" rel="noopener noreferrer"><i class='bx bx-link-external'></i></a>
                </div>
            </div>

            <div class="row">
                <img src="fotos1/blackmamba.webp" alt="aespa_sevage">
                <div class="layer">
                    <h5>Black Mamba</h5>
                    <p>2020, Single Debut</p>
                    <a href="https://www.youtube.com/watch?v=ZeerrnuLi5E" target="_blank" rel="noopener noreferrer"><i class='bx bx-link-external'></i></a>
                </div>
            </div>

            <div class="row">
                <img src="fotos1/dreams.webp" alt="aespa_sevage">
                <div class="layer">
                    <h5>Dreams Come True</h5>
                    <p>2021. regravação de um single dos anos 90'</p>
                    <a href="https://www.youtube.com/watch?v=H69tJmsgd9I" target="_blank" rel="noopener noreferrer"><i class='bx bx-link-external'></i></a>
                </div>
            </div>
        </div>
    </section>

    <!--contact section-->

    <section class="contact" id="contact">
        <div class="contact-text">
            <h2>Cadastre-se!</h2>
            <h4>Crie uma conta para garantir seu ingresso.</h4>
            <p>Entre em contato com nossa equipe:</p>

            <div class="list">
                <li><a href="#"></a>40028922</li>
                <li><a href="#"></a>pocketscrip.eventos@gmail.com</li>
                <li><a href="#"></a>Siga nas Redes Sociais!</li>
            </div>

            <div class="contact-icons">
                <a href="#"><i class="bx bxl-twitter"></i></a>
                <a href="#"><i class="bx bxl-instagram"></i></a>
                <a href="#"><i class="bx bxl-youtube"></i></a>
                <a href="#"><i class="bx bxl-tiktok"></i></a>
            </div>
        </div>

        <div class="contact-form">
            <form action="">
                <input type="name" placeholder="Nome Completo" required>
                <input type="email" placeholder="Informe seu Email" required>
                <input type="" placeholder="Telefone para Conato" required>
                <textarea name="" id="" cols="35" rows="10" placeholder="AAAA" required></textarea>
                <input type="submit" value="Enviar" class="submit" required>
            </form>
        </div>
    </section>

    <!--footer-->
    <section class="end">
        <div class="last-text">
            <p>Copyright @ 2023 by PocketScrip All Rights Reserved.</p>
        </div>

        <div class="top">
            <a href="#home"><i class="bx bx-up-arrow-alt"></i></a>
        </div>
    </section>

    <div class="button-arrow">
        <button class="arrow" onclick="back_toStart()">Volta aqui!</button>
      </div>


    <!--js links-->
    <script type="text/javascript" src="script.js"></script>

    <script>
        // Set the date we're counting down to
        var countDownDate = new Date("Sept 11, 2023 20:30:25").getTime();
        
        // Update the count down every 1 second
        var x = setInterval(function() {
        
          // Get today's date and time
          var now = new Date().getTime();
        
          // Find the distance between now and the count down date
          var distance = countDownDate - now;
        
          // Time calculations for days, hours, minutes and seconds
          var days = Math.floor(distance / (1000 * 60 * 60 * 24));
          var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          var seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
          // Display the result in the element with id="demo"
          document.getElementById("demo").innerHTML = days + "d " + hours + "h "
          + minutes + "m " + seconds + "s ";
        
          // If the count down is finished, write some text
          if (distance < 0) {
            clearInterval(x);
            document.getElementById("demo").innerHTML = "EXPIRED";
          }
        }, 1000);
        </script>
            <script>
                function back_toStart() {
                    location.replace("/")
                }
                </script>

   
    
</body>
</html>
````

## File: public/demos/site-evento/script.js
````javascript
const header = document.querySelector("header");
window.addEventListener("scroll", function(){
    header.classList.toggle("sticky", window.scrollY > 100);
})

let menu = document.querySelector('#menu-icon');
let navlist = document.querySelector('.navlist');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navlist.classList.toggle('open');
};

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navlist.classList.remove('open');
}
````

## File: public/demos/site-evento/style.css
````css
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital@1&family=Prompt:wght@200;400&display=swap');

 


*{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    text-decoration: none;
    list-style: none;
    scroll-behavior: smooth;
}

:root{
    --bg-color: #121212;
    --second-bg-color: #202020;
    --text-color: #fff;
    --second-color: #8f0ef1;
    --main-color: linear-gradient(90deg, rgba(2,0,36,1) 0%, rgba(122,4,212,1) 38%, rgba(0,212,255,1) 100%);
    --big-font: 5rem;
    --h2-font: 3rem;
    --p-font: 1.1rem;
}

body{
    background: var(--bg-color);
    color: var(--text-color);
}

header{
    position: fixed;
    width: 100%;
    top:0;
    right: 0;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: transparent;
    padding: 22px 15%;
    border-bottom: 1px solid transparent;
    transition: all .45s ease;
}

.logo{
    color: var(--text-color);
    text-shadow: 1px 2px 2px #000, -1px 2px 2px #000;
    font-size: 35px;
    font-weight: 700;
    letter-spacing: 1px;
}

span{
    color: var(--main-color);
}

.navlist{
    display: flex;
}

.navlist a{
    color: #9900FF;
    text-shadow: 20px 6px 20px #000 ;
    border-radius: 3px;
    font-size: 19px;
    font-weight: 900;
    margin: 0 25px;
    transition: all .45s ease;
    

}



.navlist a:hover{
    background: -webkit-linear-gradient(90deg, rgba(2,0,36,1) 0%, rgba(122,4,212,1) 38%, rgba(0,212,255,1) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

#menu-icon{
    font-size: 35px;
    color: var(--text-color);
    z-index: 10001;
    cursor: pointer;
    margin-left: 25px;
    display: none;
}

section{
    padding: 160px 15% 120px;
}

.home{
     
    position: relative;
    height: 100vh;
    width: 100%;
    background: linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.5)), url(fotos1/aespa05.jpg) center/cover no-repeat fixed;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: flex-start;
}

.slide{
    margin-bottom: 20px;

}

.one{
    
    color: var(--text-color) ;
    display: inline-block;
    margin-right: 15px;
    height: 32px;
    padding: 0 15px;
    line-height: 32px;
    font-size: 17px;
    font-weight: 500;
    border-radius: 5px;
    background-color: rgb(6, 1, 17) ;
}

.two{
   
    display: inline-block;
    color: var(--text-color);
    font-size: 17px;
    font-weight: 500;
}

.home-text h1{
  
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, auto));
    align-items: center;
    gap: 2rem;
    margin-top: 3px;
    max-width: 20px;
    max-height: 250px;
    width: auto;
    height: auto;
    
}

.home-text h3{
    color: var(--text-color);
    margin: 0 0 35px;
    font-size: 30px;
    font-weight: 700;
    line-height: 1.1;
    text-shadow: 6px 5px 10px #000, -1px 2px 2px #000;
}

#demo{
    font-family: ' Poppins';
    font-size: 90px;
    color: white;
    text-shadow: 0px 0px 18px #9900ff;
    display: flex;
    flex-basis: 100px;
    
}

header.sticky{
    background: var(--bg-color);
    border-bottom: 1px solid #ffffff1a;
    padding: 12px 15%;
}

.about{
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    gap: 1.5rem;
}

.about-img img{
    max-width: 530px;
    height: auto;
    width: 100%;
    border-radius: 8px;
}

.about-text h2{
    font-size: var(--h2-font);
    line-height: 1;
    text-shadow: 1px 2px 2px #000, -1px 2px 2px #000;
    
}

.about-text h4{
    font-size: 24px;
    font-weight: 600;
    color: rgb(2, 53, 73);
    line-height: 1.7;
    margin: 15px 0 30px;
}

.about-text p{
    color: grey;
    font-size: var(--p-font);
    line-height: 1.2;
    margin-bottom: 1rem;
}

.services{
    background: var(--second-bg-color);
}

.main-text{
    text-align: center;
}

.main-text p{
    color: gray;
    font-size: 15px;
    margin-bottom: 15px;
}

.main-text h2{

    font-size: var(--h2-font);
    line-height: 1;

}

.services-content{
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, auto));
    align-items: center;
    gap: 2.5rem;
    margin-top: 5rem;
}

.box{
    background: var(--second-bg-color);
    padding: 35px;
    border-radius: 8px;
    transition: all .45s ease;
}

.s-icons i{
    font-size: 32px;
    margin-bottom: 20px;

}

.box h3{
    font-size: 24px;
    font-weight: 600;
    color: var(--text-color);
    margin-bottom: 15px;
}

.box p{
    color: gray;
    font-size: 1rem;
    line-height: 1.8;
    margin-bottom: 25px;

}

.read{
    display: inline-block;
    padding: 8px 18px;
    background: #2e2e2e;
    color: var(--second-color);
    font-size: 14px;
    font-weight: 500;
    border-radius: 8px;
    transition: all .45 ease;
}

.read:hover{
    letter-spacing: 1px;
    background: #4d0180f6;
    color: var(--text-color);
}

.box:hover{
    transform: translateY(-10px);
    cursor: pointer;
}

.portfolio-content{
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, auto));
    align-items: center;
    gap: 2.5rem;
    margin-top: 5rem;

}

.row{
    position: relative;
    overflow: hidden;
    border-radius: 8px;
    cursor: pointer;
}

.row img{
    width: 100%;
    border-radius: 8px;
    display: block;
    transition: transform 0.5s;
}

.layer{
    width: 100%;
    height: 0;
    background: linear-gradient(100deg, rgb(0, 0, 1) 0%, rgb(73, 0, 71) 50%, rgb(6, 1, 17) 100%);
    position: absolute;
    border-radius: 8px;
    left: 0;
    bottom: 0;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 0 40px;
    transition: height 0.5s;
}

.layer h5{
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 15px;
}

.layer p{
    color: gray;
    font-size: 1rem;
    line-height: 1.8;
}

.layer i{
    color: purple;
    margin-top: 20px;
    font-size: 20px;
    background: var(--text-color);
    width: 60px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
}

.row:hover img{
    transform: scale(1.1);
}

.row:hover .layer{
    height: 100%;
}

.contact{
    background: var(--second-bg-color);
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    align-items: center;
    gap: 2.5rem;
}

.contact-text h4{
    color: var(--text-color);
    margin: 18px 0;
    font-size: 20px;
    font-weight: 600;
}

.contact-text h2{
    font-size: gray;
    line-height: 1;
}

.contact-text p{
    color: var(--second-color);
    font-size: var(--p-font);
    line-height: 1.8;
    margin-bottom: 30px;
}

.list{
    margin-bottom: 2.8rem;

}

.list li{
    margin-bottom: 12px;
}

.list li a{
    display: block;
    color: gray;
    font-size: 14px;
    transition: all .45s ease;
}

.list li a:hover{
    color: var(--text-color);
    transform: translateX(5px);
}

.contact-icons i{
    height: 45px;
    width: 45px;
    background: var(--main-color);
    color: var(--text-color);
    font-size: 22px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    margin-right: 15px;
    transition: all .45s ease;
}

.contact-icons i:hover{
    background: linear-gradient(100deg, rgb(0, 0, 1) 0%, rgb(73, 0, 71) 50%, rgb(6, 1, 17) 100%);
    color: rgb(0, 238, 255);
}

.contact-form{
    position: relative;
}

.contact-form form input,
form textarea{
    width: 100%;
    padding: 14px;
    background: var(--bg-color);
    color: var(--text-color);
    border: none;
    outline: none;
    font-size: 15px;
    border-radius: 8px;
    margin-bottom: 10px;
}

.contact-form textarea{

    resize: none;
    height: 240px;

}

.contact-form .submit{
    display: inline-block;
    font-size: 16px;
    background: var(--second-color);
    color: var(--text-color);
    width: 160px;
    transition: all .45s ease;
}

.contact-form .submit:hover{
    transform: scale(1.1);
    cursor: pointer;
}

.end{
    padding: 20px 15%;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    background-color: var(--bg-color);
}

.last-text p{
    color: gray;
    font-size: 14px;
}

.top i{
    padding: 10px;
    border-radius: 8px;
    font-size: 15px;
    color: var(--text-color);
    background: var(--main-color);
}

@media (max-width: 1480px){
    hearder{
        padding: 12px 2.5%;
        transition: 1s;
    }
    header.sticky{
        padding: 10px 2.5%;
        transition: 1s;;

    }

    section{
        padding: 110px 3% 60px;
    }
    .end{
        padding: 15px 3%;
    }
}

@media (max-width: 1100px){
    :root{
        --bg-font: 4rem;
        --h2-font: 2.5rem;
        --p-font: 1rem;
        transition: .1s;
    }

    .home-text h3{
        font-size: 2.5rem;
    }

    .home{
        height: 87vh;
    }

}

@media (max-width: 920px){
    .about{
        grid-template-columns: 1fr;
    }

    .about-img{
        text-align: center;
        order: 2;
    }

    .about-img img{
        width: 100%;
        height: auto;
        max-width: 100%;
    }

    .contact{
        grid-template-columns: 1fr; 
    }
}

@media (max-width: 840px){
    #menu-icon{
        display: block;
    }

    .navlist{
        position: absolute;
        top: -1000%;
        right: 0;
        left: 0;
        display: flex;
        flex-direction: column;
        background: var(--bg-color);
        text-align: left;
        transition: all .45s ease;

    }

    .navlist a{
        display: block;
        margin: 17px;
        font-size: 20px;
        transition: all .45s ease;
        color: var(--text-color);
    }

    .navlist a:hover{
        color: var(--main-color);
    }

    .navlist a.active{
        color: var(--text-color);
    }

    .navlist.open{
        top:100%;
    }
}
````

## File: public/demos/site-fotografia/style/style.css
````css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');

:root{
    --transition: all 300ms ease-in-out;
    --dark-color: #332e29;
    --light-color: #fff;
    background-color: #D8BFD8;
}

*{
    box-sizing: border-box;
    padding: 0;
    margin: 0;
    outline: 0;
    
}

html{
    font-size: 10px;
    scroll-behavior: smooth ;
}

body{
    font-size: 1.6rem;
    font-family: 'Poppins', sans-serif;
    line-height: 1.6;
}

button, .bnt{
    cursor: pointer;
    border: none;
    background: transparent;
}

ul{
    list-style-type: none;
}

a{
    text-decoration: none;
    color: var(--dark-color);
}

img{
    width: 100%;
    display: block;
}

.container{
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;

}

.vh-100{
    min-height: 100vh;
    
}

h1,h2.h3{
    margin-top: 0;
    line-height: 1.3;
    margin-bottom: 2rem;
    color: #ff00cc;
}

.flex{
    display: flex;
    align-items: center;
    justify-content: center;
}

.py-7{
    padding: 7rem 0;
}

.grid{
    display: grid;
    grid-template-columns: repeat(1, 1fr);
    gap: 1rem;
}

.lead{
    opacity: 0.9;
    padding: 1rem 0;
    font-size: 1.7rem;
    font-weight: 300  ;
    line-height: 1.8;
}

#header{
    background: linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(../midia/chihiro.jpg) center/cover no-repeat fixed;
    justify-content: flex-start;
    align-items: flex-end;
}

#header .container{
    width: 100%;
}

.hearder-content{
    padding-bottom: 4rem;
}

.header-content{
    font-size: 3.5rem;
    margin-bottom: 0;
    text-transform: uppercase;
    color: var(--light-color);
}

.hearder-content h3 {

    color: var(--light-color);
    font-weight: 300;
    letter-spacing: 4px;
    text-transform: uppercase;
    margin-top: 1.5rem;

}

.social-links{
    display: flex;
    margin-top: 3.5rem;
}

.social-links li a{
    width: 40px;
    height: 40px;
    color: rgb(191, 231, 241);
    background-color: #120a8f;
    margin-right: 1rem;
    border-radius: 3rem ;
    box-sizing: 0 0 6px 5px rgba(0, 0, 0, 0.2);
    transition: var(--transition);

}

.social-links li a:hover{
    opacity: 0.9;
}

.about-left {
    margin-bottom: 4rem;
    height: 300px;
    overflow: hidden;
}

.bnt-down{
    font-size: 3rem;
    display: inline-block;
    margin-top: 1rem;
    transition: var(--transition);
}

.bnt-down:hover{
    opacity: 0.8;
    transform: translateY(5px);
}

.bnt-down-white{
    color: var(--light-color);
}

.title{
    margin-bottom: 5rem;
}

.title h2{

    text-transform: uppercase;
    letter-spacing: 3px;
    font-weight: 600;
    position: relative;
}

.title h2::after{
    position: absolute;
    content: "";
    top: 120%;
    left: 0;
    width: 70px;
    height: 4px;
    background-color: var(--dark-color);
}




.portfolio-grid > div {
    transition: var(--transition);
}

.portfolio-grid > div:hover {
    transition: scale(0.9);
}

#footer{
    background-color: #121212;
    color: var(--light-color);
    height: 10px;
}

.footer-content{
    text-align: center;
}

.footer-content h3{
    
    color: var(--light-color);
    font-size: 2.5rem;
    letter-spacing: 1px;
}

.footer-content ul{
    flex-direction: column;

}

.footer-content ul li a{
    color: var(--light-color);
    font-size: 1.5rem;
    transition: var(--transition);
}

@media(min-width:768px){
    .about-content{
        grid-template-columns: repeat(2, 1fr);
        column-gap: 5rem;
        row-gap: 0;
    }

    .about-left{
        margin-bottom: 0;
    }
}

@media(min-width: 576px){


    .portfolio-grid{
        grid-template-columns: repeat(2, 1fr);
    }

    .portfolio-grid > div {
        height: 300px;
        overflow: hidden;

    }

    .portfolio-grid > div img {
        height: 100%;
        object-fit: cover;
    }
}

@media(min-width: 1200px){
    .portfolio-grid {
        grid-template-columns: repeat(3, 1fr);
    }
    
}

.button-arrow {
    position: fixed;
    bottom: 0;
    left: 0;
    margin: 5px;
}

.button-arrow .arrow {
    background-color: indigo;
    opacity: 0.3;
    color: white;
    font-size: 30px;
    padding: 0 5px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.button-arrow .arrow:hover {
    opacity: 1;
}
````

## File: public/demos/site-fotografia/typewriting-master/LICENSE
````
MIT License

Copyright (c) 2018 

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
````

## File: public/demos/site-fotografia/typewriting-master/README.md
````markdown
# TypeWriting

TypeWriting is a tiny lightweight JavaScript plugin for adding nice, customizable Typewriting effect using custom HTML5 attributes. This plugin is written in native JavaScript ES6 and does not requires any dependencies!

Inspired by [TraversyMedia](https://www.traversymedia.com/). I've made some changes and modifications to suit my needs, if you have an issue/idea, please feel free to fork the repo or send me a push request and i'll be happy to push it.

## Usage

1. Load the minified version `typewriting.min.js` by placing the script tag before the closing Body tag for better page speed performance.
```html
<script src="js/typewriting.min.js"></script>
```
2. Create an empty `span` tag with class name `typewrite`. You're able to pass the options using the custom HTML5 attributes:

- **data-loop:** Stop the typing loop. Value shoud be `yes` or `no`
- **data-speed:** Typing speed in millisecond. Default value is `100`
- **data-delay:** Time delay after word is complete in millisecond. Default value is `1000`
- **data-words:** Words to add separated by comma i.e. `["...","...","..."]`

```html
<h3>Hey, I'm
    <span class="typewrite" data-loop="yes" data-speed="100" data-delay="1000" data-words='["word 1", "word 2", "word 3"]'></span>
</h3>
```
## [Demo](https://awran5.github.io/typewriting/)
````

## File: public/demos/site-fotografia/typewriting-master/typewriting.js
````javascript
/**
 * @package     typeWriting
 * @description Lightweight JavaScript plugin for adding nice, customizable Typewriting effect using custom HTML5 attributes.
 * @author      Awran5 <github.com/awran5>
 * @version     1.0.1
 * @license     under MIT https://github.com/awran5/typewriting/blob/master/LICENSE
 * @see         <github.com/awran5/typewriting>
 * @tutorial    TraversyMedia https://www.youtube.com/watch?v=POX3dT-pB4E&t=307s
 */


class typeWriting {

  constructor(element) {
    this.element = element; // Selector
    this.words = JSON.parse(element.getAttribute('data-words')); // Input words
    this.speed = parseInt(element.getAttribute('data-speed'), 10) || 100; // fallback 100 ms
    this.delay = parseInt(element.getAttribute('data-delay'), 10) || 1000; // fallback 1000 ms
    this.loop = element.getAttribute('data-loop');
    this.char = ''; // word letters
    this.counter = 0; // loop counter
    this.isDeleting = false; // check when deleting letters
    this.type(); // Typing method
  }

  type() {
    // Set the words index.
    const index = this.loop === 'yes' ? this.counter % this.words.length : this.counter;
    // Get the full word
    const fullWord = this.words[index];
    // Typing speed
    let typeSpeed = this.speed;

    if (this.isDeleting) {
      // Divide speed by 2
      typeSpeed /= 2;
      // Add chars
      this.char = fullWord.substring(0, this.char.length - 1);
    } else {
      // Delete chars
      this.char = fullWord.substring(0, this.char.length + 1);
    }
    // Display on DOM
    this.element.innerHTML = `<span class="write">${this.char}</span><span class="blinking-cursor">|</span>`;
    // When word is completed
    if (!this.isDeleting && this.char === fullWord) {
      // break the loop before deletion.
      if (this.loop === "no" && this.counter >= this.words.length - 1) {
        return;
      }
      // Set char delete to true
      this.isDeleting = true;
      // Set time delay before new word
      typeSpeed = this.delay;
    } else if (this.isDeleting && this.char === '') {
      this.isDeleting = false;
      // Move to next word
      this.counter++;
    }
    // Set time out
    setTimeout(() => this.type(), typeSpeed);

  }

}

// Call the class on DOMContentLoaded
document.addEventListener('DOMContentLoaded', init)
// Select all elements and trigger the class
function init() {
  document.querySelectorAll('.typewrite').forEach(e => new typeWriting(e));
}
````

## File: public/demos/site-fotografia/typewriting-master/typewriting.min.js
````javascript
class typeWriting{constructor(a){this.element=a,this.words=JSON.parse(a.getAttribute('data-words')),this.speed=parseInt(a.getAttribute('data-speed'),10)||100,this.delay=parseInt(a.getAttribute('data-delay'),10)||1e3,this.loop=a.getAttribute('data-loop'),this.char='',this.counter=0,this.isDeleting=!1,this.type()}type(){const a='yes'===this.loop?this.counter%this.words.length:this.counter,b=this.words[a];let c=this.speed;if(this.isDeleting?(c/=2,this.char=b.substring(0,this.char.length-1)):this.char=b.substring(0,this.char.length+1),this.element.innerHTML=`<span class="write">${this.char}</span><span class="blinking-cursor">|</span>`,!this.isDeleting&&this.char===b){if('no'===this.loop&&this.counter>=this.words.length-1)return;this.isDeleting=!0,c=this.delay}else this.isDeleting&&''===this.char&&(this.isDeleting=!1,this.counter++);setTimeout(()=>this.type(),c)}}document.addEventListener('DOMContentLoaded',init);function init(){document.querySelectorAll('.typewrite').forEach(a=>new typeWriting(a))}
````

## File: public/demos/site-fotografia/index.html
````html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PS - Gallery</title>
    <link rel="stylesheet" type="text/css" href="style/style.css">

    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw==" crossorigin="anonymous" referrerpolicy="no-referrer" />

    <link rel="shortcut icon" href="midia/favicon.ico" type="image/x-icon">

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.4/font/bootstrap-icons.css">

</head>

<body>

    <!--header-->
    <header id="header" class="vh-100 flex"> 
        <div class="container">
            <div class="header-content">

                <h1>Gallery <br><span class="typewrite" 
                    data-loop="yes" data-speed="100" 
                    data-delay="2000" 
                    data-words='["Movies", "Art"]'></span>
                </h1>
                <h3>PocketScript</h3>

                <ul class="social-links">
                    <li>
                        <a href="#" class="flex">
                            <i class="fab fa-facebook-f"></i>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex">
                            <i class="fab fa-twitter"></i>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex">
                            <i class="fab fa-instagram"></i>
                        </a>
                    </li>
                    <li>
                        <a href="#" class="flex">
                            <i class="fab fa-github"></i>
                        </a>
                    </li>
                </ul>
                    

            </div>
        </div>
    </header>

    <!--fim do header-->

    <!--MAIN-->

    <main>
        <section id="about" class="about py-7">
            <div class="container">
                <div class="about-content grid">

                    <div class="about-left">
                        <img src="midia/paleta.webp" alt="imagem2">

                    </div>
                    <div class="about-right">
                        <div class="title">
                            <h2>Proposta</h2>
                        </div>
                        <p class="lead">Esse site tem a proposta de reunir cenas de filmes e séries, importantes para a cultura pop e sétima arte, que sigam uma paleta de cores semelhante a adotada pela equipe PocketScript!</p>
                        <a href="#work " class="btn-down">
                            <i class="fas fa-chevron-down"></i>
                        </a>

                    </div>
                </div>
            </div>
        </section>


       <!--Fotos-->
       <section id="portfolio" class="vh-100 py-7">
        <div class="container">
            <div class="portfolio-content">
                <div class="title">
                    <h2>Cenas Escolhidas;</h2>
                    <a href="#contact" class="btn-down-white">
                        <i class="fas fa-chevron-down"></i>
                    </a>
                </div>
                <div class="portfolio-grid grid">
                    <div><img src="midia/imagem01.webp" alt=""></div>
                    <div><img src="midia/imagem002.jpg" alt=""></div>
                    <div><img src="midia/imagem003.jpg" alt=""></div>
                    <div><img src="midia/materiasrepositorio-1504618490-1.jpeg" alt=""></div>
                    <div><img src="midia/last.jpg" alt=""></div>
                    <div><img src="midia/suspiria.jpg" alt=""></div>
                    <div><img src="midia/006.jpg" alt=""></div>
                    <div><img src="midia/007.jpg" alt=""></div>
                    <div><img src="midia/footer.jpg" alt=""></div>
                    
                    
                </div>
            </div>
        </div>
       </section>

       <!--FOOTER-->

       <footer id="footer" class="py-7">
        <div class="container">
            <div class="footer-conatiner">
            <div>
                <h3>POCKETSCRIPT</h3>
                
            </div>

            <div>
                <h3>Sabrina Lopes, Suzana Karizi, Vitor Gabriel e Yuri Cardoso</h3>
                
                <ul class="flex">
                
                </ul>
            </div>    

            </div>
        </div>
       </footer>

    </main>

    <div class="button-arrow">
        <button class="arrow" onclick="back_toStart()"><i class="bi bi-arrow-left"></i></button>
    </div>

    <script>
    function back_toStart() {
        location.replace("/")
    }
    </script>

    

    <script src="typewriting-master/typewriting.js"></script>
    
</body>
</html>
````

## File: public/demos/site-jogo/pages/game.html
````html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="../styles/reset.css">
    <link rel="stylesheet" href="../styles/game.css">
    <script defer src="../scripts/game.js"></script>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/font/bootstrap-icons.css">
    <title>PocketScript - Jogo da Memória</title>
</head>
<body>

    <main>

        <header id="header-container">
            <span class="player"></span>
            <span>Temporizador: <span class="timer"></span></span>
        </header>

        <div hidden id="interface">
            <p id="name-player"></p>
            <p id="timer-pointer"></p>
            <div class="buttons-area">
                <button class="buttons play-again" onclick="recarrega();"><i class="bi bi-arrow-clockwise"> </i>Jogar Novamente</i></button>
                <button class="buttons back-home"><i class="bi bi-house-door-fill"> </i><a href="../index.html" style="font-style: none;">Voltar a Página Anterior</a></i></button>
            </div>
        </div>
        
        <div class="grid-container">
            
        </div>
    </main>

    <script>
        const recarrega = () => {
            location.reload();
        }
    </script>

</body>
</html>
````

## File: public/demos/site-jogo/scripts/game.js
````javascript
const grid = document.querySelector('.grid-container');
const spanPlayer = document.querySelector('.player');
const timer = document.querySelector('.timer');
const interfaceWinner = document.querySelector('#interface');
const headerContainer = document.querySelector('#header-container');

const personagens = [
    'adele',
    'anitta',
    'ariana-grande',
    'beyonce',
    'billie-eilish',
    'bruno-mars',
    'demi-lovato',
    'doja-cat',
    'dua-lipa',
    'halsey',
    'katy-perry',
    'lady-gaga',
    'lana-del-rey',
    'lisa',
    'michael-jackson',
    'miley-cyrus',
    'rihanna',
    'shakira',
    'sza',
    'taylor-swift'
];

const createElement = (tag, className) => {
    const element = document.createElement(tag);
    element.className = className;
    return element;
};

let primeiraCard = '';
let segundaCard = '';
let loop = null;

const apareceInterface = () => {
    const playerName = spanPlayer.textContent || 'Jogador';
    const frase1 = `Parabéns, ${playerName}! :D`;
    const frase2 = `Seu tempo de jogo foi de ${timer.textContent}s.`;
    interfaceWinner.removeAttribute('hidden');
    interfaceWinner.setAttribute('class', 'winner-interface');
    document.getElementById('name-player').textContent = frase1;
    document.getElementById('timer-pointer').textContent = frase2;
    grid.style.filter = 'blur(5px)';
    headerContainer.style.filter = 'blur(5px)';
};

const checarEndGame = () => {
    const disabledCards = document.querySelectorAll('.disabled-card');

    if (disabledCards.length === 20) {
        clearInterval(loop);
        setTimeout(() => {
            apareceInterface();
        }, 300);
    }
};

const playAudio = (elemento) => {
    const audio = elemento.querySelector('audio');
    if (audio) {
        audio.play().catch(() => {});
    }
};

const checarCards = () => {
    const primeiroPersonagem = primeiraCard.getAttribute('data-personagem');
    const segundoPersonagem = segundaCard.getAttribute('data-personagem');

    if (primeiroPersonagem === segundoPersonagem) {
        playAudio(primeiraCard);

        primeiraCard.firstChild.classList.add('disabled-card');
        segundaCard.firstChild.classList.add('disabled-card');

        primeiraCard = '';
        segundaCard = '';

        checarEndGame();
    } else {
        setTimeout(() => {
            primeiraCard.classList.remove('reveal-card');
            segundaCard.classList.remove('reveal-card');

            primeiraCard = '';
            segundaCard = '';
        }, 500);
    }
};

const revealCard = ({ target }) => {
    const card = target.parentNode;
    if (!card || card.className.includes('reveal-card') || segundaCard !== '') {
        return;
    }

    if (primeiraCard === '') {
        card.classList.add('reveal-card');
        primeiraCard = card;
        return;
    }

    card.classList.add('reveal-card');
    segundaCard = card;
    checarCards();
};

const createCard = (personagem) => {
    const card = createElement('div', 'card');
    const front = createElement('div', 'face front');
    const back = createElement('div', 'face back');
    const audio = createElement('audio', `${personagem}`);

    front.style.backgroundImage = `url('../images/${personagem}.png')`;
    audio.src = `../audios/${personagem}.mp3`;

    card.appendChild(front);
    card.appendChild(back);
    card.appendChild(audio);

    card.addEventListener('click', revealCard);
    card.setAttribute('data-personagem', personagem);

    return card;
};

const embaralhaCartas = (lista) => {
    const armazenaCartas = [];
    const copia = [...lista].sort(() => Math.random() - 0.5);
    for (let i = 0; i < 10; i++) {
        armazenaCartas.push(copia[i]);
    }
    const listaEmbaralhada = [...armazenaCartas, ...armazenaCartas];
    return listaEmbaralhada.sort(() => Math.random() - 0.5);
};

const loadGame = () => {
    const embaralhaLista = embaralhaCartas(personagens);

    embaralhaLista.forEach((personagem) => {
        const card = createCard(personagem);
        grid.appendChild(card);
    });
};

const startTimer = () => {
    loop = setInterval(() => {
        const currentTimer = +timer.textContent;
        timer.textContent = String(currentTimer + 1);
    }, 1000);
};

window.onload = () => {
    spanPlayer.textContent = localStorage.getItem('Jogador') || 'Jogador';
    startTimer();
    loadGame();
};
````

## File: public/demos/site-jogo/scripts/login.js
````javascript
const input = document.querySelector('.login-input')
const button = document.querySelector('.login-button')
const form = document.querySelector('.login-form')

/* função para validar o botão */
const validarInput = ({ target }) => {
    if (target.value.length > 2) {
        button.removeAttribute('disabled');
        return;
    }
    button.setAttribute('disabled', '')
}

const handleSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem('Jogador', input.value);
    window.location = 'pages/game.html';
}

input.addEventListener('input', validarInput);
form.addEventListener('submit', handleSubmit);
````

## File: public/demos/site-jogo/styles/game.css
````css
main {
    display: flex;
    flex-direction: column;
    width: 100%;
    background: radial-gradient(circle at top left, rgba(70, 0, 239, 1), rgba(213, 216, 219, 1), rgba(157, 28, 209, 1));
    min-height: 100vh;
    align-items: center;
    justify-content: center;
    padding: 20px 20px 50px;
}

header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: rgba(255, 255, 255, 0.75);
    font-size: 1.2em;
    width: 100%;
    max-width: 800px;
    padding: 30px;
    margin: 0 0 30px;
    border-radius: 5px;

}

.grid-container {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 15px;
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
}

.card {
    aspect-ratio: 3/4;
    width: 100%;
    border-radius: 5px;
    position: relative;
    transition: all 400ms ease;
    transform-style: preserve-3d;
    background: #ccc;
}

.face {
    width: 100%;
    height: 100%;
    position: absolute;
    background-size: cover;
    background-position: center;
    border-radius: 5px;
    border: 2px solid #cb6ce6;
    transition: all 400ms ease;
}

.front {
    transform: rotateY(180deg);   
}

.back {
    background-image: url('../images/POP\ CULTURE.png');
    backface-visibility: hidden;
}

.reveal-card {
    transform: rotateY(180deg);
}

.disabled-card {
    filter: saturate(0);
    opacity: 0.5;
}

@keyframes aparecer {
    0% {
        opacity: 0;
    }
    100% {
        opacity: 1;
    }
}

.winner-interface {
    width: auto;
    height: auto;
    position: absolute;
    padding: 30px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    transform: translate(0%, 0%);
    z-index: 1;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 7px;
    font-size: 1em;
    color: #0f0f0f;
    transition: alls 500ms ease;
    animation-name: aparecer;
    animation-duration: 1s;
    box-shadow: 0 4px 8px 0 rgba(70, 0, 239, 0.4), 0 6px 20px 0 rgba(157, 28, 209, 0.29);
}

.buttons-area {
    display: flex;
    flex-direction: column;
    width: 100%;
    align-items: center;
    justify-content: space-between;
}

.buttons {
    padding: 7px;
    border-radius: 5px;
    width: 100%;
    margin: 10px 0 1px 0;
    filter: grayscale(20%);
    color: rgba(255, 255, 255, 0.95);
    font-size: 1em;
}

.buttons:hover {
    filter: grayscale(0);
    cursor: pointer;
}

.play-again {
    background: rgba(70, 0, 239, 1);
}

.back-home {
    background: rgba(157, 28, 209, 1);
}

#name-player {
    color: rgba(70, 0, 239, 1);
}

#timer-pointer {
    color: rgba(157, 28, 209, 1);
}
````

## File: public/demos/site-jogo/styles/login.css
````css
.login-form {
    align-items: center;
    display: flex;
    flex-direction: column;
    height: 100vh;
    justify-content: center;
}

.login-header {
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
    margin-bottom: 50px;

}

.login-header img {
    width: 100px;
}

.login-header h1 {
    color: #333;
    font-size: 1.5em;
    margin-top: 50px;
}

.login-input {
    border: 2px solid #333;
    border-radius: 8px;
    color: #333;
    font-size: 1em;
    margin-bottom: 15px;
    max-width: 300px;
    width: 100%;
    outline: none;
    padding: 15px;
}

.login-button {
    background-color: #cb6ce6;
    padding: 15px;
    border-radius: 8px;
    color: #fff;
    cursor: pointer;
    font-size: 1em;
    max-width: 300px;
    width: 100%;
}

.login-button:disabled {
    background-color: #eee;
    color: #aaa;
    cursor: auto;
}
````

## File: public/demos/site-jogo/styles/reset.css
````css
@import url('https://fonts.googleapis.com/css2?family=Merriweather:ital,wght@0,300;0,400;1,300;1,400&display=swap');



* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    list-style: none;
    border: none;
    font-family: 'Merriweather', serif;
}
````

## File: public/demos/site-jogo/index.html
````html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="./styles/reset.css">
    <link rel="stylesheet" href="./styles/login.css">
    <script defer src="./scripts/login.js"></script>
    <title>Jogo da Memória - Login</title>
    <style>
        .buttonContainer button {
    background-color: rgba(126, 43, 194, 0.85);
    width: 100%;
    border: none;
    padding: 15px;
    color: rgba(255, 255, 255, 0.9);
    font-size: 15px;
    cursor: pointer;
    border-radius: 10px;
    box-shadow: 0 0 3px 1px rgba(126, 43, 194, 0.65);
}

.buttonContainer button:hover {
    opacity: 0.8;
}

.button-arrow {
    position: fixed;
    bottom: 0;
    left: 0;
    margin: 5px;
}

.button-arrow .arrow {
    background-color: indigo;
    opacity: 0.3;
    color: white;
    font-size: 30px;
    padding: 0 5px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.button-arrow .arrow:hover {
    opacity: 1;
}
    </style>
</head>
<body>
    
    <form class="login-form">

        <div class="login-header">
            <img src="./images/PS Game.png" alt="PS Game icon">
            <h1>PS Game - Memory Game</h1>
        </div>

        <input type="text" placeholder="Nome" class="login-input">
        <button type="submit" class="login-button" disabled>Jogar</button>

    </form>

    <div class="button-arrow">
        <button class="arrow" onclick="back_toStart()">Volta aqui!</button>
    </div>

    <script>
        function back_toStart() {
            location.replace("/")
        }
    </script>

</body>
</html>
````

## File: public/demos/site-quiz/imagens/README.md
````markdown

````

## File: public/demos/site-quiz/midia/README.md
````markdown

````

## File: public/demos/site-quiz/style/style.css
````css
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif;
   
    
}

p#img{
    text-align: center;
    
}

p#dcs{
    text-align: center;
    font-family:  'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif ;
    font-size: 25px;
    color: #210542;
}
header {
    text-align: center;
    background: #121212;
    color: rgb(228, 7, 217) ;
    font-size: 20px;
    padding: 10px;
}

.container {
    max-width: 1000px;
    margin: auto;
    padding: 10px;
    background-color: #edc4f5;
    
}

section {
    border: 2px solid #5624d0;
    border-radius: 7px;
    padding: 20px;
    margin: 10px 0;
    background-color: white;
}

p#msc{
    text-align: center;
    max-width: 700px;
     background-color: #cabee9;
     padding: 5px;
   

}

label {
    display: block;
    padding: 7px;
    border-radius: 7px;
    cursor: pointer;
    border: 1px dashed #8f0778e0;
}

label:hover {
    background: #cec0fc;
}

button{
    width: 80%;
    display: block;
    margin: auto;
    padding: 10px;

    background-color: #4c0a97;
    color: #fff;
    border: none;
    cursor: pointer;
    border-radius: 20px;
}

button:hover {
    background: #76d7c8;
    color:#000;
}

h2{
  text-align: center;
}

#resultado {
    font: size 30px;
    color:darked;
}

.button-arrow {
    position: fixed;
    bottom: 0;
    left: 0;
    margin: 5px;
}

.button-arrow .arrow {
    background-color: indigo;
    opacity: 0.3;
    color: white;
    font-size: 30px;
    padding: 0 5px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
}

.button-arrow .arrow:hover {
    opacity: 1;
}
````

## File: public/demos/site-quiz/index.html
````html
<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>PS QUIZ</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.4/font/bootstrap-icons.css">
    <link rel="stylesheet" type="text/css" href="style/style.css">
    <link rel="shortcut icon" href="imagens/favicon.ico" type="image/x-icon">
    
    <title>Document</title>
</head>
<body>

    <header>
        <h1>QUIZ GAME</h1>
        <p>Jogo Musical!
            &#x1F3AE;
            &#x1F3B5;
        </p>
    </header>

    <p id="img">
        <img src="imagens/imagem2.jpg" alt="imagemjogo">
    </p>

    <p id="dcs">
        'Responda este QUIZ e teste seus conhecimentos sobre as trilhas sonoras dos jogos mais famosos do mundo'
    </p>    

<div class="container">
    <section id="p0">

        <h3> 1*- Os desenvolvedores pretendiam fazer essa franquia com múltiplos protagonistas, porém, tiveram que abandonar a ideia por causa de limitações técnicas, já que os computadores e consoles da época não conseguiriam rodar tantos personagens principais. -  </h3>

        <p id="msc"><audio src="midia/musica001.mp3" controls preload="metadata"></audio></p>


        <label><input type="radio" value="0" name="p0" onclick="resposta(0,this)"> Pokémon </label>

        <label><input type="radio" value="2" name="p0" onclick="resposta(0,this)"> GTA - San Andreas </label>

        <label><input type="radio" value="0" name="p0"onclick="resposta(0,this)"> The Witcher </label>

    </section>

    <section id="p1">

        <h3>2* -  Essa franquia de jogos detém o recorde de mais vendida de todos os tempos! - </h3>
        <p id="msc"><audio src="midia/musica002.mp3" controls preload="metadata"></audio></p>

        <label> <input type="radio" value="0" name="p1"onclick="resposta(1,this)"> Sonic </label > 

        <label> <input type="radio" value="0" name="p1"onclick="resposta(1,this)"> Pac-Man </label>

        <label> <input type="radio" value="3" name="p1"onclick="resposta(1,this)"> Super Mario Bros </label>

    </section>

    <section id="p2">

        <h3>3* - Essa franquia ganhou, em 2020, o prêmio de "Game Of The Year". - </h3>
        <p id="msc"><audio src="midia/musica003.mp3" controls preload="metadata"></audio></p>

        <label><input type="radio" value="0" name="p2"onclick="resposta(2,this)"> God Of War </label>

        <label> <input type="radio" value="0" name="p2"onclick="resposta(2,this)"> Horizon Forbidden West </label>

        <label> <input type="radio" value="3" name="p2"onclick="resposta(2,this)"> The Last Of Us </label>

    </section>

    <section id="p3">

        <h3>4* - Existem quatro skins nessa franquia que fazem referências diretas à cultura brasileira. Um exemplo de uma delas é a skin Carnanivia, inspirada no Carnaval. - </h3>
        <p id="msc"><audio src="midia/musica004.mp3" controls preload="metadata"></audio></p>

        <label><input type="radio" value="1" name="p3"onclick="resposta(3,this)"> League Of Legends </label>

        <label><input type="radio" value="0" name="p3"onclick="resposta(3,this)"> Fortnite </label>

        <label> <input type="radio" value="0" name="p3"onclick="resposta(3,this)"> Free Fire </label>

    </section>

    <section id="p4">

        <h3>5* - Além da inspiração em outras mídias, outra fonte de inspiração paras as capas da franquia eram castelos de verdade. Muitos castelos do mundo real serviram de modelo para clausura dos jogadores e ajudaram a moldar a mitologia da série. - 
        </h3>
        <p id="msc"><audio src="midia/musica005.mp3" controls preload="metadata"></audio></p>
        <label><input type="radio" value="0" name="p4"onclick="resposta(4,this)">The Incredible Adventures of Van Helsing</label>

        <label><input type="radio" value="0" name="p4"onclick="resposta(4,this)">Diablo</label>

        <label><input type="radio" value="3" name="p4"onclick="resposta(4,this)">Castlevania</label>

    </section>

    <section id="p5">

        <h3>6* - A neblina, característica mais marcante da franquia, foi adicionada porque o mundo semi-aberto do jogo tinha cenários de textura fraca, em branco ou mal renderizados – por causa das limitações visuais da época e das reduções gráficas. A névoa serviu para encobrir os defeitos. - </h3>
        <p id="msc"><audio src="midia/musica006.mp3" controls preload="metadata"></audio></p>

        <label> <input type="radio" value="1" name="p5"onclick="resposta(5,this)"> Silent Hill </label>

        <label> <input type="radio" value="0" name="p5"onclick="resposta(5,this)"> Resident Evil </label>

        <label> <input type="radio" value="0" name="p5"onclick="resposta(5,this)"> Slender Man </label>

    </section>

    <section id="p6">

        <h3>7* - Esse jogo faz, em diversos momentos, referências a filmes dos famosos Studio Ghibli - </h3>
        <p id="msc"><audio src="midia/musica007.mp3" controls preload="metadata"></audio></p>

        <label> <input type="radio" value="0" name="p6"onclick="resposta(6,this)"> Harvest Moon </label>

        <label> <input type="radio" value="2" name="p6"onclick="resposta(6,this)"> Stardew Valley  </label>

        <label> <input type="radio" value="0" name="p6"onclick="resposta(6,this)"> Animal Crossing </label>

    </section>

    <section id="p7">

        <h3>8* - Essa franquia possui diferentes finais que são alcançados dependendo das escolhas do jogador. Dessa forma,o criador do jogo planejava inserir um final alternativo na qual a recopensa seria ver um dos personagens de biquini, porém, a ideia foi descartada - </h3>
        <p id="msc"><audio src="midia/musica008.mp3" controls preload="metadata"></audio></p>

        <label> <input type="radio" value="1" name="p7"onclick="resposta(7,this)"> Undertale </label>

        <label> <input type="radio" value="0" name="p7"onclick="resposta(7,this)"> Life is Strange </label>

        <label> <input type="radio" value="0" name="p7"onclick="resposta(7,this)"> The Stanley Parable </label>

    </section>

    <section id="p8">

        <h3>9* - É a 2 franquia mais vendida de todos os tempos e o único videogame  aparecer na capa da Revista Time. A matéria comentava sobre o quanto as crianças ficavam obcecadas com o game – não de uma forma positiva. Entretanto, pelo menos, foi uma grande exposição. - </h3>
        <p id="msc"><audio src="midia/musica009.mp3" controls preload="metadata"></audio></p>

        <label> <input type="radio" value="0" name="p8"onclick="resposta(8,this)"> Digimon </label>

        <label> <input type="radio" value="0" name="p8"onclick="resposta(8,this)"> Minecraft </label>

        <label> <input type="radio" value="3" name="p8"onclick="resposta(8,this)"> Pokémon </label>

    </section>


    <section id="p9">

        <h3>1o* - Foi eleito jogo do ano em 2017 e possui diferentes mensagens de "GAME OVER" dependendo da forma que o personagem morre - </h3>
        <p id="msc"><audio src="midia/musica010.mp3" controls preload="metadata"></audio></p>

        <label> <input type="radio" value="1" name="p9"onclick="resposta(9,this)"> Zelda: Breath of the Wild </label>

        <label> <input type="radio" value="0" name="p9"onclick="resposta(9,this)"> Elden Ring </label>

        <label> <input type="radio" value="0" name="p9"onclick="resposta(9,this)"> God of War Ragnarok </label>

    </section>

    <br>
    <button onclick="corrigir()">ENVIAR</button>
    <h2><span id="resultado"></span></h2>

</div>

<div class="button-arrow">
    <button class="arrow" onclick="back_toStart()"><i class="bi bi-arrow-left"></i></button>
</div>

<script src="script.js"></script>
<script>
    function back_toStart() {
        location.replace("/")
    }
</script>



</body>
</html>
````

## File: public/demos/site-quiz/script.js
````javascript
let corretas = [2,3,3,1,3,1,2,1,3,1];
let opcao= [];
let quantidade_corretas=0;

function resposta(num_pergunta, selecionada){
    opcao[num_pergunta] = selecionada.value;

    id="p" + num_pergunta;
    labels = document.getElementById(id).childNodes;
    labels[3].style.backgroundColor="white";
    labels[5].style.backgroundColor="white";
    labels[7].style.backgroundColor="white";

    selecionada.parentNode.style.backgroundColor = "#cec0fc";
}

function corrigir(){
    quantidade_corretas= 0;
    for(i=0; i<corretas.length;i++)
    {

            if(corretas[i]==opcao[i])
            {
                quantidade_corretas++;
            }
    }

    if(quantidade_corretas == 0)
    {
        document.getElementById("resultado").innerHTML= "Infelizmente, seu resultado é " + quantidade_corretas + " :(";
    }
    else
    {
        document.getElementById("resultado").innerHTML= "Parabéns! Você acertou " + quantidade_corretas + "!";
    }

}

document.addEventListener("DOMContentLoaded", function () {
    const audios = document.querySelectorAll("audio");

    audios.forEach(function (audio) {
        audio.addEventListener("play", function () {
            audios.forEach(function (other) {
                if (other !== audio && !other.paused) {
                    other.pause();
                }
            });
        });
    });
});
````

## File: public/favicon.svg
````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <style>
    .bg { fill: #6d28d9; }
    .fg { fill: #ffffff; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #7c3aed; }
      .fg { fill: #ffffff; }
    }
  </style>
  <rect class="bg" width="64" height="64" rx="16" />
  <g class="fg">
    <path d="M20.12 37.28L11.38 20.29L17.64 20.29L23.09 31.51L28.54 20.29L34.80 20.29L26.06 37.28L26.06 43.39L20.12 43.39Z" />
    <path d="M52.63 38.60L52.63 43.06Q45.27 43.72 40.42 43.72Q37.18 43.72 35.66 42.20Q34.15 40.68 34.15 37.45L34.15 26.89Q34.15 23.42 35.71 21.85Q37.28 20.29 40.75 20.29L52.63 20.29L52.63 24.91L42.07 24.91Q40.09 24.91 40.09 26.89L40.09 37.45Q40.09 38.20 40.53 38.65Q40.98 39.10 41.67 39.10Q42.36 39.10 43.19 39.08Q44.01 39.06 44.90 39.03Q45.79 39 46.70 38.96Q47.61 38.93 49.04 38.83Q50.48 38.73 52.63 38.60Z" />
  </g>
</svg>
````

## File: public/og-image.svg
````xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
  <defs>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(167, 139, 250, 0.08)" stroke-width="1" />
    </pattern>
    <radialGradient id="glow" cx="80%" cy="20%" r="60%">
      <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#110f17" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#110f17" />
  <rect width="1200" height="630" fill="url(#grid)" />
  <rect width="1200" height="630" fill="url(#glow)" />
  <rect x="48" y="48" width="1104" height="534" rx="28" fill="none" stroke="rgba(167, 139, 250, 0.25)" stroke-width="2" />

  <!-- Monogram badge (Russo One paths) -->
  <rect x="96" y="108" width="96" height="96" rx="22" fill="#7c3aed" />
  <g transform="translate(96, 108) scale(1.5)" fill="#ffffff">
    <path d="M20.12 37.28L11.38 20.29L17.64 20.29L23.09 31.51L28.54 20.29L34.80 20.29L26.06 37.28L26.06 43.39L20.12 43.39Z" />
    <path d="M52.63 38.60L52.63 43.06Q45.27 43.72 40.42 43.72Q37.18 43.72 35.66 42.20Q34.15 40.68 34.15 37.45L34.15 26.89Q34.15 23.42 35.71 21.85Q37.28 20.29 40.75 20.29L52.63 20.29L52.63 24.91L42.07 24.91Q40.09 24.91 40.09 26.89L40.09 37.45Q40.09 38.20 40.53 38.65Q40.98 39.10 41.67 39.10Q42.36 39.10 43.19 39.08Q44.01 39.06 44.90 39.03Q45.79 39 46.70 38.96Q47.61 38.93 49.04 38.83Q50.48 38.73 52.63 38.60Z" />
  </g>

  <text x="96" y="295" fill="#ece9f5" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="68" font-weight="700" letter-spacing="-1.5">
    Yuri Cardoso
  </text>
  <text x="96" y="362" fill="#a78bfa" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="34" font-weight="600">
    Desenvolvedor Full-Stack · IA &amp; Dados
  </text>
  <text x="96" y="424" fill="#9d97ae" font-family="system-ui, -apple-system, 'Segoe UI', sans-serif" font-size="25">
    Aplicações web de ponta a ponta · Fortaleza, CE
  </text>

  <rect x="96" y="484" width="320" height="44" rx="22" fill="rgba(167, 139, 250, 0.14)" stroke="rgba(167, 139, 250, 0.35)" stroke-width="1.5" />
  <text x="122" y="513" fill="#c4b5fd" font-family="ui-monospace, Consolas, monospace" font-size="20">
    yuricardososmd.github.io
  </text>
</svg>
````

## File: src/app/contato/page.tsx
````typescript
import type { Metadata } from 'next';
import { ContactView } from '@/components/sections/contact-view';

export const metadata: Metadata = {
  alternates: { canonical: '/contato' },
  title: 'Contato',
  description:
    'Entre em contato com Yuri Cardoso por formulário, e-mail, LinkedIn ou WhatsApp para vagas e projetos.',
};

export default function ContactPage() {
  return <ContactView />;
}
````

## File: src/app/projetos/[slug]/page.tsx
````typescript
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProjectDetailView } from '@/components/sections/project-detail';
import { projects } from '@/data/projects';
import { ptBR } from '@/i18n/pt-BR';

interface ProjectSlugPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectSlugPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: 'Projeto não encontrado',
    };
  }

  return {
    title: ptBR[project.titleKey],
    description: ptBR[project.summaryKey],
    alternates: { canonical: `/projetos/${project.slug}` },
  };
}

export default async function ProjectSlugPage({ params }: ProjectSlugPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailView project={project} />;
}
````

## File: src/app/servicos/page.tsx
````typescript
import type { Metadata } from 'next';
import { ServicesView } from '@/components/sections/services-view';

export const metadata: Metadata = {
  alternates: { canonical: '/servicos' },
  title: 'Serviços',
  description:
    'Construo aplicações web completas, painéis de dados e automações práticas para tirar gargalos operacionais do papel.',
};

export default function ServicesPage() {
  return <ServicesView />;
}
````

## File: src/app/sobre/page.tsx
````typescript
import type { Metadata } from 'next';
import { AboutView } from '@/components/sections/about-view';

export const metadata: Metadata = {
  alternates: { canonical: '/sobre' },
  title: 'Sobre',
  description:
    'Trajetória profissional, formação acadêmica (UFC / IFCE), stack técnica, certificações e eventos de Yuri Cardoso.',
};

export default function AboutPage() {
  return <AboutView />;
}
````

## File: src/app/error.tsx
````typescript
'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/languageContext';

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  const { t } = useLanguage();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="mx-auto flex max-w-2xl flex-col items-start px-4 py-24 sm:px-6"
    >
      <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        {t('error.title')}
      </h1>
      <p className="mt-3 text-base text-muted">{t('error.description')}</p>
      <Button onClick={() => retry()} className="mt-8">
        {t('error.reload')}
      </Button>
    </main>
  );
}
````

## File: src/app/global-error.tsx
````typescript
'use client';

import './globals.css';
import { resolveInitialLanguage, translations } from '@/i18n/languageContext';

/** Substitui o layout raiz quando ele mesmo falha, por isso não há providers aqui. */
export default function GlobalError({ retry }: { error: unknown; retry: () => void }) {
  const language =
    typeof window === 'undefined'
      ? 'pt-BR'
      : resolveInitialLanguage(window.location.hash, window.location.search);
  const dictionary = translations[language];

  return (
    <html lang={language} className="dark">
      <body className="bg-canvas text-ink">
        <title>{dictionary['error.title']}</title>
        <main className="mx-auto max-w-2xl px-4 py-24">
          <h1 className="text-3xl font-bold">{dictionary['error.title']}</h1>
          <p className="mt-3 text-muted">{dictionary['error.description']}</p>
          <button
            type="button"
            onClick={() => retry()}
            className="mt-8 min-h-[44px] cursor-pointer rounded-full bg-accent px-5 text-sm font-medium text-accent-ink"
          >
            {dictionary['error.reload']}
          </button>
        </main>
      </body>
    </html>
  );
}
````

## File: src/app/manifest.ts
````typescript
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Yuri Cardoso — Desenvolvedor Full Stack',
    short_name: 'Yuri Cardoso',
    description:
      'Portfólio de Yuri Cardoso, desenvolvedor full-stack em Fortaleza, CE. Aplicações web de ponta a ponta, IA aplicada e dados.',
    start_url: '/',
    display: 'standalone',
    background_color: '#110f17',
    theme_color: '#6d28d9',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/favicon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
````

## File: src/app/page.tsx
````typescript
import type { Metadata } from 'next';
import { HomeSections } from '@/components/sections/home-sections';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return <HomeSections />;
}
````

## File: src/app/robots.ts
````typescript
import type { MetadataRoute } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yuricardososmd.github.io';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
````

## File: src/app/sitemap.ts
````typescript
import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yuricardososmd.github.io';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${siteUrl}/projetos`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/servicos`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/sobre`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/contato`, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${siteUrl}/projetos/${project.slug}`,
    changeFrequency: 'monthly',
    priority: project.featured ? 0.8 : 0.6,
  }));

  return [...staticRoutes, ...projectRoutes];
}
````

## File: src/components/ai/assistant-context.tsx
````typescript
'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

interface AssistantContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  openAssistant: () => void;
  closeAssistant: () => void;
  toggleAssistant: () => void;
}

const AssistantContext = createContext<AssistantContextValue | null>(null);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  const openAssistant = useCallback(() => setOpen(true), []);
  const closeAssistant = useCallback(() => setOpen(false), []);
  const toggleAssistant = useCallback(() => setOpen((prev) => !prev), []);

  const value = useMemo<AssistantContextValue>(
    () => ({ open, setOpen, openAssistant, closeAssistant, toggleAssistant }),
    [open, openAssistant, closeAssistant, toggleAssistant],
  );

  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>;
}

export function useAssistant(): AssistantContextValue {
  const context = useContext(AssistantContext);
  if (!context) {
    throw new Error('useAssistant must be used within AssistantProvider.');
  }
  return context;
}
````

## File: src/components/ai/assistant-launcher.tsx
````typescript
'use client';

import { Sparkles } from 'lucide-react';
import { useSyncExternalStore } from 'react';
import { useAssistant } from '@/components/ai/assistant-context';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';

function subscribeScroll(callback: () => void): () => void {
  window.addEventListener('scroll', callback, { passive: true });
  return () => window.removeEventListener('scroll', callback);
}

/** Botão flutuante separado do painel, para o painel só ser baixado quando for usado. */
export function AssistantLauncher({ onIntent }: { onIntent: () => void }) {
  const { openAssistant } = useAssistant();
  const { language } = useLanguage();
  const isEn = language === 'en-US';
  // No celular o botão só aparece após rolar, para não cobrir os links do hero.
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    () => window.scrollY > 160,
    () => false,
  );

  return (
    <button
      type="button"
      onClick={openAssistant}
      onPointerEnter={onIntent}
      onFocus={onIntent}
      aria-label={isEn ? 'Open AI Portfolio Assistant' : 'Abrir Assistente de IA do Portfólio'}
      className={cn(
        'fixed bottom-5 right-5 z-40 inline-flex min-h-[48px] min-w-[48px] cursor-pointer items-center justify-center gap-2 rounded-full border border-line-strong bg-raised text-xs font-semibold text-ink shadow-lg transition-all hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 sm:py-2.5',
        !scrolled && 'max-sm:invisible max-sm:opacity-0',
      )}
    >
      <Sparkles size={15} className="text-accent" aria-hidden="true" />
      <span className="hidden sm:inline">{isEn ? 'Ask AI' : 'Assistente IA'}</span>
    </button>
  );
}
````

## File: src/components/ui/badge.tsx
````typescript
import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-accent text-accent-ink',
        secondary: 'border-line bg-canvas text-muted',
        outline: 'border-line-strong bg-transparent text-ink',
        accent: 'border-accent/25 bg-accent-soft text-accent',
        signal: 'border-signal/30 bg-signal-soft text-signal-ink',
      },
    },
    defaultVariants: {
      variant: 'secondary',
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
````

## File: src/components/ui/button.tsx
````typescript
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 cursor-pointer',
  {
    variants: {
      variant: {
        default: 'bg-accent text-accent-ink shadow-xs hover:bg-accent-hover',
        destructive: 'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90',
        outline:
          'border border-line-strong bg-surface text-ink hover:border-accent hover:text-accent',
        secondary: 'bg-surface text-ink border border-line hover:bg-raised',
        ghost: 'text-ink hover:bg-surface hover:text-accent',
        link: 'text-accent underline-offset-4 hover:underline',
      },
      size: {
        default: 'min-h-[44px] px-5 py-2.5',
        sm: 'min-h-[36px] px-3.5 py-1.5 text-xs',
        lg: 'min-h-[48px] px-6 py-3 text-base',
        icon: 'min-h-[44px] min-w-[44px] p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };
````

## File: src/components/ui/command.tsx
````typescript
'use client';

import * as React from 'react';
import { Command as CommandPrimitive } from 'cmdk';
import { Search } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

function Command({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      className={cn(
        'flex h-full w-full flex-col overflow-hidden rounded-2xl bg-raised text-ink',
        className,
      )}
      {...props}
    />
  );
}

interface CommandDialogProps extends React.ComponentPropsWithoutRef<typeof Dialog> {
  title?: string;
}

function CommandDialog({ children, title = 'Command Palette', ...props }: CommandDialogProps) {
  return (
    <Dialog {...props}>
      <DialogContent className="overflow-hidden p-0 shadow-2xl" hideClose>
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <Command className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted [&_[cmdk-group]:not([hidden])_~[cmdk-group]]:pt-0 [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]_svg]:h-4 [&_[cmdk-input-wrapper]_svg]:w-4 [&_[cmdk-item]]:px-3 [&_[cmdk-item]]:py-2.5">
          {children}
        </Command>
      </DialogContent>
    </Dialog>
  );
}

function CommandInput({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>) {
  return (
    <div className="flex items-center gap-3 border-b border-line px-4" cmdk-input-wrapper="">
      <Search className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
      <CommandPrimitive.Input
        className={cn(
          'flex h-12 w-full rounded-md bg-transparent py-3 text-sm text-ink outline-none placeholder:text-muted disabled:cursor-not-allowed disabled:opacity-50',
          className,
        )}
        {...props}
      />
    </div>
  );
}

function CommandList({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cn('max-h-[60vh] overflow-y-auto overflow-x-hidden p-1.5', className)}
      {...props}
    />
  );
}

function CommandEmpty(
  props: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>,
) {
  return <CommandPrimitive.Empty className="py-8 text-center text-sm text-muted" {...props} />;
}

function CommandGroup({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      className={cn('overflow-hidden py-1 text-ink', className)}
      {...props}
    />
  );
}

function CommandSeparator({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator className={cn('-mx-1 my-1 h-px bg-line', className)} {...props} />
  );
}

function CommandItem({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cn(
        'relative flex min-h-[42px] cursor-pointer select-none items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm outline-none transition-colors data-[selected=true]:bg-accent-soft data-[selected=true]:text-accent data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50',
        className,
      )}
      {...props}
    />
  );
}

function CommandShortcut({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('ml-auto font-mono text-xs tracking-widest text-muted', className)}
      {...props}
    />
  );
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
};
````

## File: src/components/ui/label.tsx
````typescript
'use client';

import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cn } from '@/lib/utils';

function Label({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>) {
  return (
    <LabelPrimitive.Root
      className={cn(
        'text-xs font-semibold leading-none text-ink peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
        className,
      )}
      {...props}
    />
  );
}

export { Label };
````

## File: src/components/ui/sheet.tsx
````typescript
'use client';

import * as React from 'react';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { cva, type VariantProps } from 'class-variance-authority';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Sheet = SheetPrimitive.Root;
const SheetTrigger = SheetPrimitive.Trigger;
const SheetClose = SheetPrimitive.Close;
const SheetPortal = SheetPrimitive.Portal;

function SheetOverlay({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      className={cn('fixed inset-0 z-50 bg-black/55 backdrop-blur-xs', className)}
      {...props}
    />
  );
}

const sheetVariants = cva(
  'fixed z-50 flex flex-col gap-4 bg-raised p-6 text-ink shadow-xl transition ease-in-out focus:outline-none',
  {
    variants: {
      side: {
        top: 'inset-x-0 top-0 border-b border-line rounded-b-2xl',
        bottom: 'inset-x-0 bottom-0 border-t border-line rounded-t-2xl max-h-[85vh] overflow-y-auto',
        left: 'inset-y-0 left-0 h-full w-full max-w-md border-r border-line',
        right: 'inset-y-0 right-0 h-full w-full max-w-lg border-l border-line',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  },
);

interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof SheetPrimitive.Content>,
    VariantProps<typeof sheetVariants> {
  hideClose?: boolean;
}

function SheetContent({
  side = 'right',
  className,
  children,
  hideClose = false,
  ...props
}: SheetContentProps) {
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content className={cn(sheetVariants({ side }), className)} {...props}>
        {children}
        {!hideClose && (
          <SheetPrimitive.Close
            aria-label="Fechar"
            className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex flex-col space-y-1.5 text-left', className)} {...props} />;
}

function SheetFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('mt-auto flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}

function SheetTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      className={cn('font-display text-lg font-bold text-ink', className)}
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description className={cn('text-sm text-muted', className)} {...props} />
  );
}

export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
````

## File: src/components/HeroPhoto.tsx
````typescript
'use client';

import Image from 'next/image';
import { profile } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';

interface HeroPhotoProps {
  priority?: boolean;
}

export function HeroPhoto({ priority = true }: HeroPhotoProps) {
  const { t } = useLanguage();

  return (
    <div className="relative mx-auto max-w-xs lg:max-w-none">
      {/* Constructivist geometric backing: purple circle + angled bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -top-3 h-28 w-28 rounded-full bg-brand-600/20 dark:bg-brand-500/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-24 w-3/4 -skew-x-12 rounded-lg bg-brand-700 dark:bg-brand-600"
      />

      <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-2.5">
        <Image
          src={profile.photoUrl}
          alt={t('about.photoAlt')}
          width={400}
          height={500}
          sizes="(max-width: 1024px) 320px, 384px"
          priority={priority}
          className="aspect-[4/5] w-full rounded-xl object-cover object-top"
        />
      </div>
    </div>
  );
}
````

## File: src/components/providers.tsx
````typescript
'use client';

import { domAnimation, LazyMotion, MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';
import { AssistantProvider } from '@/components/ai/assistant-context';
import { AudienceProvider } from '@/features/audience/AudienceProvider';
import { ThemeProvider } from '@/features/theme/ThemeProvider';
import { LanguageProvider } from '@/i18n/LanguageProvider';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <ThemeProvider>
          <LanguageProvider>
            <AudienceProvider>
              <AssistantProvider>{children}</AssistantProvider>
            </AudienceProvider>
          </LanguageProvider>
        </ThemeProvider>
      </LazyMotion>
    </MotionConfig>
  );
}
````

## File: src/components/SocialLinks.tsx
````typescript
'use client';

import { socialLinks } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';

interface SocialLinksProps {
  className?: string;
}

export function SocialLinks({ className }: SocialLinksProps) {
  const { t } = useLanguage();

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {socialLinks.map(({ id, label, href, icon: Icon }) => {
        const text = 'key' in label ? t(label.key) : label.text;
        const isExternal = href.startsWith('http');
        return (
          <a
            key={id}
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={text}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-raised"
          >
            <Icon size={16} aria-hidden="true" />
            <span>{text}</span>
          </a>
        );
      })}
    </div>
  );
}
````

## File: src/components/StackSection.tsx
````typescript
'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { stackGroups } from '@/data/stack';
import { useLanguage } from '@/i18n/languageContext';

export function StackSection() {
  const { t } = useLanguage();

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stackGroups.map((group) => (
        <div
          key={group.id}
          className="flex flex-col rounded-2xl border border-line bg-raised p-5"
        >
          <h3 className="font-display text-base font-bold text-ink">{t(group.titleKey)}</h3>
          <ul className="mt-4 space-y-3">
            {group.items.map((item) => {
              const content = (
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="block text-sm font-semibold text-ink">{item.name}</span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                      {t(item.contextKey)}
                    </span>
                  </div>
                  {item.filterTech && (
                    <ArrowUpRight
                      size={14}
                      className="mt-0.5 shrink-0 text-muted transition-colors group-hover:text-accent"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );

              return (
                <li key={item.slug}>
                  {item.filterTech ? (
                    <Link
                      href={`/projetos?tech=${encodeURIComponent(item.filterTech)}`}
                      title={t('stack.filterHint')}
                      className="group block w-full rounded-xl border border-transparent bg-canvas/70 px-3 py-2 text-left transition-colors hover:border-line hover:bg-raised"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className="rounded-xl bg-canvas/70 px-3 py-2">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
````

## File: src/components/TestimonialsSection.tsx
````typescript
'use client';

import { Quote } from 'lucide-react';
import { testimonials } from '@/data/testimonials';
import { useLanguage } from '@/i18n/languageContext';

export function TestimonialsSection() {
  const { t } = useLanguage();

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="home-testimonials-heading"
      className="bg-surface py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2
            id="home-testimonials-heading"
            className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {t('testimonials.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t('testimonials.subtitle')}
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-raised p-6"
            >
              <div>
                <Quote size={18} className="text-muted" aria-hidden="true" />
                <blockquote className="mt-3 text-sm leading-relaxed text-ink">
                  “{item.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="text-sm font-semibold text-ink">{item.author}</p>
                <p className="text-xs text-muted">
                  {item.company ? `${item.role} · ${item.company}` : item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
````

## File: src/data/certificates.ts
````typescript
import type { Certificate, CertificateGroup } from '../types';

export const certificates: Certificate[] = [
  {
    key: 'oracle',
    group: 'database',
    name: 'certificate.oracle.name',
    provider: { text: 'Udemy' },
  },
  {
    key: 'linux',
    group: 'support',
    name: 'certificate.linux.name',
    provider: { text: 'Udemy' },
  },
  {
    key: 'blip',
    group: 'ai',
    name: 'certificate.blip.name',
    provider: { text: 'Udemy' },
  },
  {
    key: 'genai',
    group: 'ai',
    name: 'certificate.genai.name',
    provider: { text: 'Geração Tech 3.0 IEL Ceará' },
  },
  {
    key: 'itil',
    group: 'support',
    name: 'certificate.itil.name',
    provider: { key: 'certificate.itil.provider' },
  },
  {
    key: 'networks',
    group: 'networks',
    name: 'certificate.networks.name',
    provider: { text: 'Coursera Google + CIEE' },
  },
  {
    key: 'support',
    group: 'support',
    name: 'certificate.support.name',
    provider: { text: 'Coursera Google + CIEE' },
  },
  {
    key: 'apprentice',
    group: 'support',
    name: 'certificate.apprentice.name',
    provider: { text: 'Centro de Integração Empresa-Escola - CIEE' },
  },
];

const groupOrder: CertificateGroup[] = ['database', 'networks', 'ai', 'support'];

export const certificateGroups = groupOrder.map((key) => ({
  key,
  items: certificates.filter((certificate) => certificate.group === key),
}));
````

## File: src/data/education.ts
````typescript
import type { Education } from '../types';

export const education: Education[] = [
  {
    key: 'degree',
    institution: 'Universidade Federal do Ceará (UFC)',
  },
  {
    key: 'technical',
    institution: 'Instituto Federal do Ceará (IFCE)',
  },
];
````

## File: src/data/events.ts
````typescript
import type { Certificate } from '../types';

export const events: Certificate[] = [
  {
    key: 'apple',
    name: 'event.apple.name',
    provider: { key: 'event.apple.description' },
  },
];
````

## File: src/data/experiences.ts
````typescript
import type { Experience } from '../types';

export const experiences: Experience[] = [
  {
    key: 'iprede',
    company: 'IPREDE · Projeto de Extensão UFC (PREX)',
    current: true,
    highlight: true,
  },
  {
    key: 'assistant',
    company: 'Lanlink Informática LTDA',
    current: true,
  },
  {
    key: 'helpdesk',
    company: 'Lanlink Serviços de Informática SA',
  },
  {
    key: 'apprentice',
    company: 'Centro Cearense de Oftalmologia / CCO - CLDO',
  },
];
````

## File: src/data/testimonials.ts
````typescript
import type { Testimonial } from '../types';

// TODO: adicionar depoimentos reais de clientes, gestores ou parceiros de projeto.
// Enquanto estiver vazio, a seção de depoimentos permanece oculta automaticamente.
export const testimonials: Testimonial[] = [];
````

## File: src/features/audience/audienceContext.ts
````typescript
'use client';

import { createContext, useContext } from 'react';
import type { AudienceMode } from '../../types';

export interface AudienceContextValue {
  audience: AudienceMode;
  setAudience: (mode: AudienceMode) => void;
  toggleAudience: () => void;
}

export const AudienceContext = createContext<AudienceContextValue | null>(null);

export function isAudienceMode(value: string | null): value is AudienceMode {
  return value === 'companies' || value === 'freelance';
}

export function resolveInitialAudience(hash?: string, search?: string): AudienceMode {
  const combined = `${search ?? ''}&${hash ?? ''}`;
  const match = /[?&](?:modo|mode)=(freelance|empresas|companies)(?:&|$)/i.exec(combined);
  if (match) {
    return match[1].toLowerCase() === 'freelance' ? 'freelance' : 'companies';
  }

  try {
    const stored = localStorage.getItem('audience');
    if (isAudienceMode(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }

  return 'companies';
}

export function useAudience(): AudienceContextValue {
  const context = useContext(AudienceContext);
  if (!context) {
    throw new Error('useAudience must be used within AudienceProvider.');
  }
  return context;
}
````

## File: src/features/projects/ProjectCard.tsx
````typescript
'use client';

import { ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import type { MouseEvent } from 'react';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';
import { ProjectVisual } from './previews/ProjectVisual';

interface ProjectCardProps {
  project: Project;
  compact?: boolean;
  visualClassName?: string;
  className?: string;
  priority?: boolean;
}

export function ProjectCard({
  project,
  compact = false,
  visualClassName,
  className,
  priority = false,
}: ProjectCardProps) {
  const { t } = useLanguage();
  const isComingSoon = project.status === 'coming-soon';

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  const tierLabel =
    project.tier === 'case-study'
      ? t('projects.tier.caseStudy')
      : project.tier === 'concept'
        ? t('projects.tier.concept')
        : t('projects.tier.lab');

  return (
    <article
      onMouseMove={isComingSoon ? undefined : handleMouseMove}
      className={cn(
        'group flex flex-col justify-between rounded-2xl bg-surface p-5 transition-colors',
        isComingSoon
          ? 'border border-dashed border-line-strong hover:bg-raised'
          : 'spotlight-card border border-line hover:border-line-strong hover:bg-raised',
        className,
      )}
    >
      <div>
        <ProjectVisual
          project={project}
          priority={priority}
          className={cn(compact ? 'aspect-[16/9]' : undefined, visualClassName)}
        />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={isComingSoon ? 'signal' : 'accent'}>
              {isComingSoon ? t('projects.status.comingSoon') : t('projects.status.published')}
            </Badge>
            <span className="text-xs font-medium text-muted">{tierLabel}</span>
            {project.aiUsage && (
              <Badge variant="secondary" title={t(`projects.aiUsage.${project.aiUsage}.desc`)}>
                {t(`projects.aiUsage.${project.aiUsage}`)}
              </Badge>
            )}
          </div>
          <span className="text-xs text-muted">{project.year}</span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-ink">
          <Link
            href={`/projetos/${project.slug}`}
            className="text-left hover:text-accent focus-visible:underline"
          >
            {t(project.titleKey)}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted">{t(project.summaryKey)}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t('projects.drawer.stack')}>
          {project.tagsKeys.slice(0, compact ? 3 : 4).map((tagKey) => (
            <li
              key={tagKey}
              className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-xs text-muted"
            >
              {t(tagKey)}
            </li>
          ))}
        </ul>
      </div>

      {/* Actions always visible — never gated on hover */}
      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <Link
          href={`/projetos/${project.slug}`}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:bg-accent hover:text-accent-ink"
        >
          <span>{t('projects.action.details')}</span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>

        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-4 text-xs font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-ink"
          >
            <span>{t('projects.action.demo')}</span>
            <ExternalLink size={13} aria-hidden="true" />
          </a>
        )}

        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-line px-3.5 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:text-ink"
          >
            <Code2 size={14} aria-hidden="true" />
            <span>{t('projects.action.code')}</span>
          </a>
        )}
      </div>
    </article>
  );
}
````

## File: src/features/theme/themeContext.ts
````typescript
'use client';

import { createContext, useContext } from 'react';

export interface ThemeOrigin {
  x: number;
  y: number;
}

export interface ThemeContextValue {
  dark: boolean;
  setDark: (dark: boolean) => void;
  toggleTheme: (origin?: ThemeOrigin) => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

export function readStoredThemePreference(): 'light' | 'dark' | null {
  try {
    const theme = localStorage.getItem('theme');
    if (theme === 'light' || theme === 'dark') {
      return theme;
    }
    const legacy = localStorage.getItem('darkMode');
    if (legacy === 'ativado') return 'dark';
    if (legacy === 'desativado') return 'light';
  } catch {
    // Ignore storage errors
  }
  return null;
}

export function resolveInitialDark(): boolean {
  const stored = readStoredThemePreference();
  if (stored !== null) {
    return stored === 'dark';
  }
  if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
    return true;
  }
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider.');
  }
  return context;
}
````

## File: src/features/theme/ThemeProvider.tsx
````typescript
'use client';

import { useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext, resolveInitialDark, type ThemeContextValue } from './themeContext';

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => void;
};

const THEME_CHANGE_EVENT = 'portfolio-theme-change';

function applyThemeToDom(dark: boolean) {
  const root = document.documentElement;
  root.classList.toggle('dark', dark);
  root.style.colorScheme = dark ? 'dark' : 'light';
  const themeColor = dark ? '#110f17' : '#f6f5fa';
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute('content', themeColor);
  });
}

function persistTheme(dark: boolean) {
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    // Ignore storage errors
  }
}

function subscribeTheme(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);

  const mediaQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-color-scheme: dark)')
      : null;
  mediaQuery?.addEventListener('change', callback);

  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    mediaQuery?.removeEventListener('change', callback);
  };
}

function getThemeServerSnapshot(): boolean {
  return false;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const dark = useSyncExternalStore(subscribeTheme, resolveInitialDark, getThemeServerSnapshot);

  useEffect(() => {
    applyThemeToDom(dark);
  }, [dark]);

  const setDark = useCallback((nextDark: boolean) => {
    persistTheme(nextDark);
    applyThemeToDom(nextDark);
    window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
  }, []);

  const toggleTheme = useCallback(() => {
    const nextDark = !dark;
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc = document as DocumentWithViewTransition;

    if (!doc.startViewTransition || prefersReducedMotion) {
      setDark(nextDark);
      return;
    }

    doc.startViewTransition(() => {
      flushSync(() => {
        setDark(nextDark);
      });
    });
  }, [dark, setDark]);

  const value = useMemo<ThemeContextValue>(
    () => ({ dark, setDark, toggleTheme }),
    [dark, setDark, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
````

## File: src/features/theme/ThemeToggle.tsx
````typescript
'use client';

import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import type { MouseEvent } from 'react';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import { useTheme } from './themeContext';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
}

export function ThemeToggle({ className, showLabel = false }: ThemeToggleProps) {
  const { dark, toggleTheme } = useTheme();
  const { t } = useLanguage();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const hasCoords = event.clientX !== 0 || event.clientY !== 0;
    toggleTheme({
      x: hasCoords ? event.clientX : rect.left + rect.width / 2,
      y: hasCoords ? event.clientY : rect.top + rect.height / 2,
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={dark ? t('theme.toLight') : t('theme.toDark')}
      aria-pressed={dark}
      className={cn(
        'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-3 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-raised',
        className,
      )}
    >
      <span className="relative flex h-4 w-4 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={dark ? 'sun' : 'moon'}
            initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center"
          >
            {dark ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
          </m.span>
        </AnimatePresence>
      </span>
      {showLabel && (
        <span>{dark ? t('theme.lightLabel') : t('theme.darkLabel')}</span>
      )}
    </button>
  );
}
````

## File: src/i18n/languageContext.ts
````typescript
'use client';

import { createContext, useContext } from 'react';
import { enUS } from './en-US';
import { ptBR } from './pt-BR';

export const supportedLanguages = ['pt-BR', 'en-US'] as const;
export type Language = (typeof supportedLanguages)[number];
export type TranslationKey = keyof typeof ptBR;
export type Translator = (key: TranslationKey) => string;

export const translations: Record<Language, Record<TranslationKey, string>> = {
  'pt-BR': ptBR,
  'en-US': enUS,
};

export function isLanguage(value: string | null): value is Language {
  return value === 'pt-BR' || value === 'en-US';
}

export function resolveInitialLanguage(hash?: string, search?: string): Language {
  const combined = `${search ?? ''}&${hash ?? ''}`;
  const match = /[?&]lang=(en|pt)(?:[-_][a-z]+)?(?:&|$)/i.exec(combined);
  if (match) {
    return match[1].toLowerCase() === 'en' ? 'en-US' : 'pt-BR';
  }

  try {
    const stored = localStorage.getItem('language');
    if (isLanguage(stored)) {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }

  return 'pt-BR';
}

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translator;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider.');
  }
  return context;
}
````

## File: src/i18n/LanguageSwitch.tsx
````typescript
'use client';

import { cn } from '@/lib/utils';
import { useLanguage } from './languageContext';

interface LanguageSwitchProps {
  className?: string;
}

export function LanguageSwitch({ className }: LanguageSwitchProps) {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('language.selector')}
      className={cn(
        'inline-flex items-center rounded-full border border-line bg-surface p-0.5 text-xs font-medium',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => setLanguage('pt-BR')}
        aria-pressed={language === 'pt-BR'}
        aria-label={t('language.ptFull')}
        className={cn(
          'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full px-3 transition-colors',
          language === 'pt-BR'
            ? 'bg-ink text-canvas'
            : 'text-muted hover:text-ink',
        )}
      >
        {t('language.pt')}
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en-US')}
        aria-pressed={language === 'en-US'}
        aria-label={t('language.enFull')}
        className={cn(
          'inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full px-3 transition-colors',
          language === 'en-US'
            ? 'bg-ink text-canvas'
            : 'text-muted hover:text-ink',
        )}
      >
        {t('language.en')}
      </button>
    </div>
  );
}
````

## File: src/i18n/useResumeUrl.ts
````typescript
'use client';

import { getResumeUrl } from '@/data/profile';
import { useLanguage } from './languageContext';

/** Endereço do currículo no idioma atual. */
export function useResumeUrl(): string {
  return getResumeUrl(useLanguage().language);
}
````

## File: src/lib/schemas/contact.ts
````typescript
import { z } from 'zod';

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Informe seu nome (mínimo 2 caracteres).')
    .max(100, 'O nome deve ter no máximo 100 caracteres.'),
  email: z
    .string()
    .trim()
    .email('Informe um e-mail válido.')
    .max(160, 'O e-mail deve ter no máximo 160 caracteres.'),
  subject: z
    .string()
    .trim()
    .min(3, 'Informe um assunto (mínimo 3 caracteres).')
    .max(140, 'O assunto deve ter no máximo 140 caracteres.'),
  company: z.string().trim().max(100).optional().default(''),
  timeline: z.string().trim().max(100).optional().default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Escreva uma mensagem com pelo menos 10 caracteres.')
    .max(2000, 'A mensagem deve ter no máximo 2000 caracteres.'),
  website: z.string().max(200).optional().default(''),
});

export type ContactFormInput = z.infer<typeof contactSchema>;

export type ContactFieldName = keyof ContactFormInput;

export type ContactFieldErrors = Partial<Record<ContactFieldName, string[]>>;

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  company: string;
  timeline: string;
  message: string;
}

export interface ContactActionState {
  status: 'idle' | 'success' | 'error';
  code?: 'sent' | 'simulated' | 'validation' | 'rate_limited' | 'send_failed';
  message?: string;
  fieldErrors?: ContactFieldErrors;
  values?: ContactFormValues;
}
````

## File: src/lib/rate-limit.ts
````typescript
export interface RateLimitConfig {
  windowMs: number;
  maxRequests: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export interface RateLimiter {
  check: (key: string, now?: number) => RateLimitResult;
  reset: () => void;
}

export function createRateLimiter({ windowMs, maxRequests }: RateLimitConfig): RateLimiter {
  const hits = new Map<string, number[]>();

  function pruneExpired(timestamps: number[], windowStart: number): number[] {
    return timestamps.filter((ts) => ts > windowStart);
  }

  return {
    check(key: string, now = Date.now()): RateLimitResult {
      const windowStart = now - windowMs;
      const existing = hits.get(key) ?? [];
      const active = pruneExpired(existing, windowStart);

      if (active.length >= maxRequests) {
        const oldest = active[0] ?? now;
        hits.set(key, active);
        return {
          allowed: false,
          remaining: 0,
          resetAt: oldest + windowMs,
        };
      }

      const updated = [...active, now];
      hits.set(key, updated);

      // Periodic cleanup of stale keys to prevent unbounded memory growth
      if (hits.size > 500) {
        for (const [entryKey, entryTimestamps] of hits.entries()) {
          const valid = pruneExpired(entryTimestamps, windowStart);
          if (valid.length === 0) {
            hits.delete(entryKey);
          } else {
            hits.set(entryKey, valid);
          }
        }
      }

      return {
        allowed: true,
        remaining: Math.max(0, maxRequests - updated.length),
        resetAt: updated[0] + windowMs,
      };
    },
    reset() {
      hits.clear();
    },
  };
}

export function getClientIp(requestHeaders: Headers): string {
  const forwardedFor = requestHeaders.get('x-forwarded-for');
  if (forwardedFor) {
    const firstIp = forwardedFor.split(',')[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = requestHeaders.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  return 'local';
}
````

## File: src/lib/url-preference.ts
````typescript
/**
 * Remove parâmetros de preferência (ex.: ?lang, ?modo) da query e do hash.
 * Enquanto ficam na URL eles vencem o que foi salvo, e os botões deixam de funcionar.
 * Retorna true se havia algum.
 */
export function stripUrlParams(names: string[]): boolean {
  const url = new URL(window.location.href);
  const matches = (key: string) => names.includes(key.toLowerCase());

  const strip = (query: string): string | null => {
    const params = new URLSearchParams(query);
    const found = [...params.keys()].filter(matches);
    if (found.length === 0) return null;
    found.forEach((key) => params.delete(key));
    return params.toString();
  };

  const search = strip(url.search);
  if (search !== null) url.search = search;

  const [hashPath, hashQuery] = url.hash.split('?');
  const hash = hashQuery === undefined ? null : strip(hashQuery);
  if (hash !== null) url.hash = hash ? `${hashPath}?${hash}` : hashPath;

  if (search === null && hash === null) return false;
  window.history.replaceState(window.history.state, '', url);
  return true;
}
````

## File: src/lib/utils.ts
````typescript
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
````

## File: src/test/ai-context.test.ts
````typescript
import { describe, expect, it } from 'vitest';
import { buildPortfolioContext, PORTFOLIO_SYSTEM_PROMPT } from '@/data/ai-context';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';

describe('ai-context', () => {
  it('consolida perfil, projetos e regras estritas no system prompt', () => {
    const context = buildPortfolioContext();

    expect(context).toContain(profile.name);
    expect(context).toContain(profile.email);
    expect(context).toContain(profile.resumeUrl);

    for (const project of projects) {
      expect(context).toContain(`/projetos/${project.slug}`);
    }

    expect(PORTFOLIO_SYSTEM_PROMPT).toContain('Responda APENAS com base nos dados factuais');
  });
});
````

## File: src/test/contact-action.test.ts
````typescript
import { afterEach, describe, expect, it, vi } from 'vitest';
import { submitContactAction } from '@/actions/contact';

vi.mock('next/headers', () => ({ headers: async () => new Headers() }));

function validForm(): FormData {
  const data = new FormData();
  data.set('name', 'Ana Recrutadora');
  data.set('email', 'ana@empresa.com');
  data.set('subject', 'Vaga Full Stack');
  data.set('message', 'Gostaríamos de agendar uma conversa.');
  return data;
}

describe('submitContactAction sem RESEND_API_KEY', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('em produção avisa que falhou, preserva o texto e não registra dados pessoais', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.stubEnv('NODE_ENV', 'production');
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    const state = await submitContactAction({ status: 'idle' }, validForm());

    expect(state.status).toBe('error');
    expect(state.code).toBe('send_failed');
    expect(state.values?.message).toContain('agendar');
    expect(info).not.toHaveBeenCalled();
    expect(JSON.stringify(error.mock.calls)).not.toContain('ana@empresa.com');
  });

  it('fora de produção mantém o envio simulado', async () => {
    vi.stubEnv('RESEND_API_KEY', '');
    vi.spyOn(console, 'info').mockImplementation(() => {});

    const state = await submitContactAction({ status: 'idle' }, validForm());

    expect(state.code).toBe('simulated');
  });
});
````

## File: src/test/contact-form.test.tsx
````typescript
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ContactForm } from '@/components/sections/contact-form';
import { LanguageProvider } from '@/i18n/LanguageProvider';

vi.mock('@/actions/contact', () => ({
  submitContactAction: vi.fn(async () => ({
    status: 'error',
    code: 'validation',
    fieldErrors: { email: ['E-mail inválido'], message: ['Mensagem curta'] },
  })),
}));

describe('ContactForm', () => {
  afterEach(cleanup);

  it('leva o foco ao primeiro campo inválido e declara autocomplete', async () => {
    const { container } = render(
      <LanguageProvider>
        <ContactForm />
      </LanguageProvider>,
    );

    await act(async () => {
      fireEvent.submit(container.querySelector('form')!);
    });

    await waitFor(() => expect(document.activeElement?.id).toBe('contact-email'));
    expect(screen.getByLabelText('E-mail *').getAttribute('autocomplete')).toBe('email');
    expect(container.querySelector('#contact-name')?.getAttribute('autocomplete')).toBe('name');
    expect(container.querySelector('#contact-company')?.getAttribute('autocomplete')).toBe(
      'organization',
    );
  });
});
````

## File: src/test/contact-schema.test.ts
````typescript
import { describe, expect, it } from 'vitest';
import { contactSchema } from '@/lib/schemas/contact';

describe('contactSchema', () => {
  it('valida corretamente um payload completo e aplica trim', () => {
    const result = contactSchema.safeParse({
      name: '  Ana Recrutadora  ',
      email: 'ana@empresa.com',
      subject: 'Vaga Full Stack Pleno',
      company: 'Tech Corp',
      timeline: 'Imediato',
      message: 'Olá Yuri, gostaríamos de agendar uma entrevista técnica.',
      website: '',
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Ana Recrutadora');
      expect(result.data.email).toBe('ana@empresa.com');
    }
  });

  it('rejeita e-mail inválido, nome curto e mensagem curta com erros por campo', () => {
    const result = contactSchema.safeParse({
      name: 'A',
      email: 'email-invalido',
      subject: 'Oi',
      message: 'Curta',
      website: '',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      expect(errors.name).toBeDefined();
      expect(errors.email).toBeDefined();
      expect(errors.subject).toBeDefined();
      expect(errors.message).toBeDefined();
    }
  });
});
````

## File: src/test/error-page.test.tsx
````typescript
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ErrorPage from '@/app/error';
import { LanguageProvider } from '@/i18n/LanguageProvider';

describe('página de erro de rota', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('mostra a mensagem traduzida e permite tentar de novo', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const retry = vi.fn();

    render(
      <LanguageProvider>
        <ErrorPage error={new Error('boom')} retry={retry} />
      </LanguageProvider>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Recarregar página' }));

    expect(screen.getByRole('heading').textContent).toBe('Algo deu errado');
    expect(retry).toHaveBeenCalledOnce();
  });
});
````

## File: src/test/i18n.test.tsx
````typescript
import fs from 'node:fs';
import path from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { LanguageProvider } from '../i18n/LanguageProvider';
import { LanguageSwitch } from '../i18n/LanguageSwitch';
import { enUS } from '../i18n/en-US';
import { useLanguage } from '../i18n/languageContext';
import { ptBR } from '../i18n/pt-BR';

function Consumer() {
  const { language, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="headline">{t('hero.headline.companies')}</span>
      <LanguageSwitch />
    </div>
  );
}

describe('i18n', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('mantém paridade exata de chaves não vazias entre pt-BR e en-US', () => {
    const ptKeys = Object.keys(ptBR).sort();
    const enKeys = Object.keys(enUS).sort();
    expect(enKeys).toEqual(ptKeys);

    for (const key of ptKeys) {
      expect(ptBR[key as keyof typeof ptBR].trim().length).toBeGreaterThan(0);
      expect(enUS[key as keyof typeof enUS].trim().length).toBeGreaterThan(0);
    }
  });

  it('usa pt-BR por padrão na primeira visita e alterna para en-US com persistência', async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('pt-BR');
    expect(document.documentElement.lang).toBe('pt-BR');

    await user.click(screen.getByRole('button', { name: 'English (US)' }));

    expect(screen.getByTestId('lang')).toHaveTextContent('en-US');
    expect(document.documentElement.lang).toBe('en-US');
    expect(localStorage.getItem('language')).toBe('en-US');
    expect(screen.getByTestId('headline')).toHaveTextContent(enUS['hero.headline.companies']);
  });

  it('aceita sobrescrita via ?lang=en na hash URL', () => {
    window.history.replaceState(null, '', '/#/?lang=en');
    render(
      <LanguageProvider>
        <Consumer />
      </LanguageProvider>,
    );

    expect(screen.getByTestId('lang')).toHaveTextContent('en-US');
  });

  it('mantém arquivos de código em UTF-8 sem BOM e sem mojibake (Ã, â€, Â)', () => {
    const walk = (dir: string): string[] =>
      fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return walk(full);
        return /\.(ts|tsx|css|html|md)$/.test(entry.name) && entry.name !== 'i18n.test.tsx'
          ? [full]
          : [];
      });

    const targets = [
      path.resolve(process.cwd(), 'src/app/layout.tsx'),
      path.resolve(process.cwd(), 'README.md'),
      ...walk(path.resolve(process.cwd(), 'src')),
    ];

    const mojibakePattern = /(Ã|â€|Â)/;
    for (const file of targets) {
      const buf = fs.readFileSync(file);
      const hasBom = buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
      expect(hasBom, `BOM encontrado em ${file}`).toBe(false);
      const content = buf.toString('utf8');
      expect(mojibakePattern.test(content), `Mojibake encontrado em ${file}`).toBe(false);
    }
  });
});
````

## File: src/test/rate-limit.test.ts
````typescript
import { describe, expect, it } from 'vitest';
import { createRateLimiter, getClientIp } from '@/lib/rate-limit';

describe('createRateLimiter', () => {
  it('permite até maxRequests dentro da janela e bloqueia excessos', () => {
    const limiter = createRateLimiter({ windowMs: 60_000, maxRequests: 2 });

    const first = limiter.check('127.0.0.1', 1000);
    const second = limiter.check('127.0.0.1', 2000);
    const third = limiter.check('127.0.0.1', 3000);

    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);

    // Após expirar a janela, libera novamente
    const afterWindow = limiter.check('127.0.0.1', 62_000);
    expect(afterWindow.allowed).toBe(true);
  });

  it('extrai IP corretamente de x-forwarded-for e x-real-ip', () => {
    const h1 = new Headers({ 'x-forwarded-for': '203.0.113.10, 10.0.0.1' });
    expect(getClientIp(h1)).toBe('203.0.113.10');

    const h2 = new Headers({ 'x-real-ip': '198.51.100.5' });
    expect(getClientIp(h2)).toBe('198.51.100.5');

    const h3 = new Headers();
    expect(getClientIp(h3)).toBe('local');
  });
});
````

## File: src/test/resume.test.ts
````typescript
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getResumeUrl, profile } from '@/data/profile';
import { supportedLanguages } from '@/i18n/languageContext';

describe('currículo por idioma', () => {
  it('sempre aponta para um PDF que existe em public/', () => {
    for (const language of supportedLanguages) {
      const file = path.resolve(process.cwd(), 'public', getResumeUrl(language).slice(1));
      expect(fs.existsSync(file), `${language}: ${file}`).toBe(true);
    }
  });

  it('usa o PDF em português enquanto não houver versão em inglês', () => {
    expect(getResumeUrl('pt-BR')).toBe(profile.resumeUrl);
    expect(getResumeUrl('en-US')).toBe(profile.resumeUrlEn ?? profile.resumeUrl);
  });
});
````

## File: src/test/setup.ts
````typescript
import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});
````

## File: src/test/url-preference.test.tsx
````typescript
import { act, cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AudienceProvider } from '@/features/audience/AudienceProvider';
import { useAudience } from '@/features/audience/audienceContext';
import { LanguageProvider } from '@/i18n/LanguageProvider';
import { useLanguage } from '@/i18n/languageContext';

function Probe() {
  const { language, setLanguage } = useLanguage();
  const { audience, setAudience } = useAudience();
  return (
    <>
      <output>{`${language} ${audience}`}</output>
      <button onClick={() => setLanguage('pt-BR')}>pt</button>
      <button onClick={() => setAudience('companies')}>companies</button>
    </>
  );
}

function renderProbe() {
  return render(
    <LanguageProvider>
      <AudienceProvider>
        <Probe />
      </AudienceProvider>
    </LanguageProvider>,
  );
}

describe('preferências vindas da URL', () => {
  afterEach(() => {
    cleanup();
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  it('aplica ?lang e ?modo, salva e limpa a URL sem perder outros parâmetros', () => {
    window.history.replaceState(null, '', '/projetos?lang=en&modo=freelance&tech=react');
    renderProbe();

    expect(screen.getByRole('status').textContent).toBe('en-US freelance');
    expect(localStorage.getItem('language')).toBe('en-US');
    expect(localStorage.getItem('audience')).toBe('freelance');
    expect(window.location.search).toBe('?tech=react');
  });

  it('não trava os botões depois de abrir um link com parâmetros', () => {
    window.history.replaceState(null, '', '/?lang=en&modo=freelance');
    renderProbe();

    act(() => screen.getByText('pt').click());
    act(() => screen.getByText('companies').click());

    expect(screen.getByRole('status').textContent).toBe('pt-BR companies');
  });
});
````

## File: src/types/next-images.d.ts
````typescript
/// <reference types="next" />
/// <reference types="next/image-types/global" />
````

## File: .editorconfig
````
root = true

[*]
charset = utf-8
end_of_line = lf
insert_final_newline = true
trim_trailing_whitespace = true
indent_style = space
indent_size = 2

[*.md]
trim_trailing_whitespace = false
````

## File: .env.example
````
# Chave da API Gemini para o Assistente de IA (/api/chat)
GOOGLE_GENERATIVE_AI_API_KEY=

# Chave da API Resend para envio real de e-mails no formulário de contato
# Se ausente em ambiente local, o formulário valida normalmente e registra log simulado
RESEND_API_KEY=

# Remetente verificado no Resend (opcional; fallback: onboarding@resend.dev)
RESEND_FROM_EMAIL=

# E-mail de destino das mensagens do formulário
CONTACT_TO_EMAIL=yu.cardoso10@gmail.com

# URL pública do site para Metadata API, sitemap.xml e robots.txt
NEXT_PUBLIC_SITE_URL=http://localhost:3000
````

## File: .gitattributes
````
* text=auto eol=lf
````

## File: .gitignore
````
# Dependências e build
node_modules
dist
dist-ssr
.next
out
next-env.d.ts
*.tsbuildinfo

# Arquivos legados / empacotados
portfolio-dist.zip
repomix-output.xml

# Testes e cache
coverage
.eslintcache
.vite

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Variáveis de ambiente e segurança
.env
.env.*
!.env.example
*.pem
*.key
*.p12

# Sourcemaps e backups
*.map
*.bak
*.backup

# Sistema operacional e editor
.DS_Store
Thumbs.db
.vscode/*
!.vscode/extensions.json
````

## File: AGENTS.md
````markdown
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
````

## File: eslint.config.js
````javascript
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

const eslintConfig = [
  {
    ignores: ['.next/**', 'out/**', 'dist/**', 'public/**', 'next-env.d.ts'],
  },
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      '@typescript-eslint/no-unused-vars': ['error', { ignoreRestSiblings: true }],
    },
  },
];

export default eslintConfig;
````

## File: next.config.ts
````typescript
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
````

## File: postcss.config.mjs
````javascript
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
````

## File: tsconfig.json
````json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["DOM", "DOM.Iterable", "ES2022"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": [
    "next-env.d.ts",
    "**/*.ts",
    "**/*.tsx",
    ".next/types/**/*.ts",
    ".next/dev/types/**/*.ts"
  ],
  "exclude": ["node_modules", "public"]
}
````

## File: vitest.config.ts
````typescript
import path from 'node:path';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: false,
  },
});
````

## File: src/actions/contact.ts
````typescript
'use server';

import { headers } from 'next/headers';
import { Resend } from 'resend';
import { profile } from '@/data/profile';
import { createRateLimiter, getClientIp } from '@/lib/rate-limit';
import {
  contactSchema,
  type ContactActionState,
  type ContactFormValues,
} from '@/lib/schemas/contact';

const contactLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 5,
});

function readFormField(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

export async function submitContactAction(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const raw = {
    name: readFormField(formData, 'name'),
    email: readFormField(formData, 'email'),
    subject: readFormField(formData, 'subject'),
    company: readFormField(formData, 'company'),
    timeline: readFormField(formData, 'timeline'),
    message: readFormField(formData, 'message'),
    website: readFormField(formData, 'website'),
  };

  const values: ContactFormValues = {
    name: raw.name,
    email: raw.email,
    subject: raw.subject,
    company: raw.company,
    timeline: raw.timeline,
    message: raw.message,
  };

  // Silent honeypot protection against bots
  if (raw.website.trim().length > 0) {
    return {
      status: 'success',
      code: 'sent',
      message: 'Mensagem enviada com sucesso.',
    };
  }

  const requestHeaders = await headers();
  const ip = getClientIp(requestHeaders);
  const rate = contactLimiter.check(ip);

  if (!rate.allowed) {
    return {
      status: 'error',
      code: 'rate_limited',
      message: 'Muitas tentativas em sequência. Aguarde alguns minutos e tente novamente.',
      values,
    };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: 'error',
      code: 'validation',
      message: 'Verifique os campos destacados antes de enviar.',
      fieldErrors: parsed.error.flatten().fieldErrors,
      values,
    };
  }

  const { name, email, subject, company, timeline, message } = parsed.data;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();

  if (!resendApiKey) {
    // Em produção, fingir sucesso faria a mensagem se perder sem ninguém saber.
    if (process.env.NODE_ENV === 'production') {
      console.error('[contact] RESEND_API_KEY ausente em produção: mensagem não enviada.');
      return {
        status: 'error',
        code: 'send_failed',
        message: 'Não foi possível enviar sua mensagem agora. Tente novamente ou use o e-mail direto.',
        values,
      };
    }

    console.info('[contact] Simulated send (RESEND_API_KEY missing):', {
      name,
      email,
      subject,
      company: company || null,
      timeline: timeline || null,
      messageLength: message.length,
      timestamp: new Date().toISOString(),
    });

    return {
      status: 'success',
      code: 'simulated',
      message:
        'Mensagem validada em modo local (RESEND_API_KEY não configurada — envio simulado no servidor).',
    };
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio <onboarding@resend.dev>';

  const bodyLines = [
    `Nome: ${name}`,
    `E-mail: ${email}`,
    company ? `Empresa: ${company}` : null,
    timeline ? `Prazo: ${timeline}` : null,
    `Assunto: ${subject}`,
    '',
    message,
  ].filter((line): line is string => line !== null);

  try {
    const resend = new Resend(resendApiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfólio] ${subject}`,
      text: bodyLines.join('\n'),
    });

    if (error) {
      console.error('[contact] Resend error:', error);
      return {
        status: 'error',
        code: 'send_failed',
        message: 'Não foi possível enviar sua mensagem agora. Tente novamente ou use o e-mail direto.',
        values,
      };
    }

    return {
      status: 'success',
      code: 'sent',
      message: 'Mensagem enviada com sucesso! Responderei em breve.',
    };
  } catch (err) {
    console.error('[contact] Unexpected send error:', err);
    return {
      status: 'error',
      code: 'send_failed',
      message: 'Erro inesperado ao enviar mensagem. Tente novamente mais tarde.',
      values,
    };
  }
}
````

## File: src/app/api/chat/route.ts
````typescript
import { google } from '@ai-sdk/google';
import { convertToModelMessages, streamText, type UIMessage } from 'ai';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { PORTFOLIO_SYSTEM_PROMPT } from '@/data/ai-context';
import { createRateLimiter, getClientIp } from '@/lib/rate-limit';

export const maxDuration = 30;

const chatLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 20,
});

const textPartSchema = z.object({
  type: z.literal('text'),
  text: z.string().min(1).max(2000),
});

const genericPartSchema = z
  .object({
    type: z.string(),
    text: z.string().max(2000).optional(),
  })
  .passthrough();

const uiMessageSchema = z.object({
  id: z.string().max(128).optional(),
  // Apenas 'user' e 'assistant': impede injeção de instruções de sistema pelo navegador.
  role: z.enum(['user', 'assistant']),
  parts: z.array(z.union([textPartSchema, genericPartSchema])).min(1).max(20),
});

const chatRequestSchema = z.object({
  messages: z.array(uiMessageSchema).min(1).max(20),
});

export async function POST(req: Request): Promise<Response> {
  const ip = getClientIp(req.headers);
  const rate = chatLimiter.check(ip);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error:
          'Limite temporário de perguntas atingido. Aguarde alguns minutos e tente novamente.',
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Corpo da requisição JSON inválido.' }, { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Formato ou limite de mensagens inválido.' },
      { status: 400 },
    );
  }

  const totalChars = parsed.data.messages.reduce((sum, msg) => {
    const msgChars = msg.parts.reduce(
      (partSum, part) => partSum + (typeof part.text === 'string' ? part.text.length : 0),
      0,
    );
    return sum + msgChars;
  }, 0);

  if (totalChars > 12000) {
    return NextResponse.json(
      { error: 'Conversa muito longa. Limpe o histórico para continuar.' },
      { status: 400 },
    );
  }

  if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY?.trim()) {
    return NextResponse.json(
      {
        error:
          'Assistente de IA indisponível no momento: GOOGLE_GENERATIVE_AI_API_KEY não configurada no ambiente.',
      },
      { status: 503 },
    );
  }

  // Mantém somente partes de texto, descartando qualquer outro tipo enviado pelo cliente.
  const sanitizedMessages = parsed.data.messages
    .map(({ role, parts }) => ({
      role,
      parts: parts
        .filter((part) => part.type === 'text' && typeof part.text === 'string')
        .map((part) => ({ type: 'text' as const, text: part.text as string })),
    }))
    .filter((msg) => msg.parts.length > 0) as Array<Omit<UIMessage, 'id'>>;

  // O Gemini 3.x responde 400 quando a conversa termina em um turno do modelo.
  if (sanitizedMessages.at(-1)?.role !== 'user') {
    return NextResponse.json({ error: 'Nenhuma mensagem de texto válida.' }, { status: 400 });
  }

  const modelMessages = await convertToModelMessages(sanitizedMessages);

  const result = streamText({
    model: google('gemini-3.5-flash-lite'),
    system: PORTFOLIO_SYSTEM_PROMPT,
    messages: modelMessages,
    maxOutputTokens: 600,
    // Tokens de raciocínio contam no limite acima, por isso o nível mínimo é explícito.
    providerOptions: { google: { thinkingConfig: { thinkingLevel: 'minimal' } } },
  });

  return result.toUIMessageStreamResponse();
}
````

## File: src/app/projetos/page.tsx
````typescript
import type { Metadata } from 'next';
import { Suspense } from 'react';
import {
  ProjectsCatalog,
  ProjectsCatalogFallback,
} from '@/components/sections/projects-catalog';

export const metadata: Metadata = {
  alternates: { canonical: '/projetos' },
  title: 'Projetos',
  description:
    'Estudos de caso, projetos conceituais em IA e dados, e laboratório de aplicações web de Yuri Cardoso.',
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<ProjectsCatalogFallback />}>
      <ProjectsCatalog />
    </Suspense>
  );
}
````

## File: src/app/globals.css
````css
@import "tailwindcss";

@custom-variant dark (&:where(.dark, .dark *));

@theme {
  --color-brand-50: #f5f3ff;
  --color-brand-100: #ede9fe;
  --color-brand-200: #ddd6fe;
  --color-brand-300: #c4b5fd;
  --color-brand-400: #a78bfa;
  --color-brand-500: #8b5cf6;
  --color-brand-600: #7c3aed;
  --color-brand-700: #6d28d9;
  --color-brand-800: #5b21b6;
  --color-brand-900: #4c1d95;
  --color-brand-950: #2e1065;
}

:root {
  --bg-canvas: #f6f5fa;
  --bg-surface: #fbfaff;
  --bg-raised: #ffffff;
  --fg-ink: #1a1530;
  --fg-muted: #5f5a72;
  --border-line: rgb(26 21 48 / 0.10);
  --border-field: #878299;
  --danger: #b91c1c;
  --danger-ink: #ffffff;
  --border-strong: rgb(26 21 48 / 0.20);
  --accent: var(--color-brand-700);
  --accent-hover: var(--color-brand-800);
  --accent-soft: rgb(109 40 217 / 0.1);
  --accent-ink: #ffffff;
  --signal: #e8b10c;
  --signal-ink: #7a5400;
  --signal-soft: rgb(232 177 12 / 0.15);
  --grid-line: rgb(26 21 48 / 0.05);
  --spotlight-color: rgb(109 40 217 / 0.12);
}

.dark {
  --bg-canvas: #110f17;
  --bg-surface: #17141f;
  --bg-raised: #1f1b29;
  --fg-ink: #ece9f5;
  --fg-muted: #9d97ae;
  --border-line: rgb(236 233 245 / 0.10);
  --border-field: #6e6887;
  --danger: #f87171;
  --danger-ink: #2b0a0a;
  --border-strong: rgb(236 233 245 / 0.20);
  --accent: var(--color-brand-400);
  --accent-hover: var(--color-brand-300);
  --accent-soft: rgb(167 139 250 / 0.12);
  --accent-ink: #110f17;
  --signal: #f2c94c;
  --signal-ink: #f2c94c;
  --signal-soft: rgb(232 201 76 / 0.12);
  --grid-line: rgb(236 233 245 / 0.045);
  --spotlight-color: rgb(167 139 250 / 0.14);
}

@theme inline {
  --color-canvas: var(--bg-canvas);
  --color-surface: var(--bg-surface);
  --color-raised: var(--bg-raised);
  --color-ink: var(--fg-ink);
  --color-muted: var(--fg-muted);
  --color-line: var(--border-line);
  --color-field: var(--border-field);
  --color-line-strong: var(--border-strong);
  --color-accent: var(--accent);
  --color-accent-hover: var(--accent-hover);
  --color-accent-soft: var(--accent-soft);
  --color-accent-ink: var(--accent-ink);
  --color-signal: var(--signal);
  --color-signal-ink: var(--signal-ink);
  --color-signal-soft: var(--signal-soft);
  --color-background: var(--bg-canvas);
  --color-foreground: var(--fg-ink);
  --color-card: var(--bg-surface);
  --color-card-foreground: var(--fg-ink);
  --color-popover: var(--bg-raised);
  --color-popover-foreground: var(--fg-ink);
  --color-primary: var(--accent);
  --color-primary-foreground: var(--accent-ink);
  --color-secondary: var(--bg-surface);
  --color-secondary-foreground: var(--fg-ink);
  --color-muted-foreground: var(--fg-muted);
  --color-destructive: var(--danger);
  --color-destructive-foreground: var(--danger-ink);
  --color-border: var(--border-line);
  --color-input: var(--border-strong);
  --color-ring: var(--accent);
  --font-display: var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-ibm-plex-sans), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-ibm-plex-mono), ui-monospace, monospace;
}

@layer base {
  html,
  body {
    overflow-x: clip;
    background-color: var(--bg-canvas);
    color: var(--fg-ink);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    margin: 0;
    min-width: 320px;
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }

  :focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 3px;
  }

  ::selection {
    background-color: var(--color-brand-200);
    color: var(--color-brand-950);
  }

  .dark ::selection {
    background-color: var(--color-brand-800);
    color: var(--color-brand-50);
  }
}

/* Entrada do hero: anima só a posição, para o conteúdo aparecer já na primeira pintura. */
@keyframes rise-in {
  from {
    transform: translateY(12px);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .rise-in {
    animation: rise-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  }

  .rise-in-delayed {
    animation-delay: 0.08s;
  }
}

@keyframes status-pulse {
  0% {
    transform: scale(1);
    opacity: 0.6;
  }
  75%,
  100% {
    transform: scale(2.2);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .status-dot-pulse {
    animation: status-pulse 2.2s ease-out infinite;
  }
}

.hero-grid {
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 24px 24px;
  mask-image: linear-gradient(to bottom, #000 0%, rgb(0 0 0 / 0.5) 55%, transparent 100%);
  -webkit-mask-image: linear-gradient(
    to bottom,
    #000 0%,
    rgb(0 0 0 / 0.5) 55%,
    transparent 100%
  );
}

.spotlight-card {
  position: relative;
}

@media (hover: hover) and (pointer: fine) {
  .spotlight-card::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    pointer-events: none;
    opacity: 0;
    transition: opacity 220ms ease;
    background: radial-gradient(
      420px circle at var(--spot-x, 50%) var(--spot-y, 50%),
      var(--spotlight-color),
      transparent 65%
    );
  }

  .spotlight-card:hover::before {
    opacity: 1;
  }
}

/* View Transitions API 150ms crossfade */
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 150ms;
  animation-timing-function: ease;
}

@media (prefers-reduced-motion: reduce) {
  .spotlight-card::before {
    display: none;
  }

  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation: none;
  }
}
````

## File: src/app/layout.tsx
````typescript
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk } from 'next/font/google';
import type { ReactNode } from 'react';
import { AppShell } from '@/components/layout/app-shell';
import { Providers } from '@/components/providers';
import { cn } from '@/lib/utils';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
  // Só aparece em rótulos pequenos: não vale o pré-carregamento.
  preload: false,
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://yuricardososmd.github.io';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Yuri Cardoso | Portfólio',
    template: '%s | Yuri Cardoso',
  },
  description:
    'Yuri Cardoso, desenvolvedor full-stack em Fortaleza, CE. Aplicações web de ponta a ponta, agora também com IA e dados. Projetos, serviços freelance e currículo.',
  openGraph: {
    type: 'website',
    siteName: 'Yuri Cardoso',
    locale: 'pt_BR',
    alternateLocale: ['en_US'],
    url: '/',
    title: 'Yuri Cardoso | Desenvolvedor full-stack',
    description:
      'Aplicações web de ponta a ponta, agora também com IA e dados. Projetos, serviços e currículo.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Yuri Cardoso — Desenvolvedor full-stack',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Yuri Cardoso | Desenvolvedor full-stack',
    description:
      'Aplicações web de ponta a ponta, agora também com IA e dados. Projetos, serviços e currículo.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [{ url: '/icon-192.png' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f5fa' },
    { media: '(prefers-color-scheme: dark)', color: '#110f17' },
  ],
};

const themeInitScript = `(function(){try{var r=document.documentElement;var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){var l=localStorage.getItem('darkMode');t=l==='ativado'?'dark':l==='desativado'?'light':null;}var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;r.classList.toggle('dark',d);r.style.colorScheme=d?'dark':'light';var c=d?'#110f17':'#f6f5fa';document.querySelectorAll('meta[name="theme-color"]').forEach(function(m){m.setAttribute('content',c);});var lang=localStorage.getItem('language');var p=/[?&]lang=(en|pt)/i.exec(window.location.search);if(p)lang=p[1].toLowerCase()==='en'?'en-US':'pt-BR';if(lang==='en-US'||lang==='pt-BR')r.lang=lang;}catch(e){}})();`;

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Yuri Cardoso',
  url: siteUrl,
  email: 'mailto:yu.cardoso10@gmail.com',
  jobTitle: 'Desenvolvedor Full Stack',
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Universidade Federal do Ceará' },
    { '@type': 'EducationalOrganization', name: 'Instituto Federal do Ceará' },
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Fortaleza',
    addressRegion: 'CE',
    addressCountry: 'BR',
  },
  sameAs: [
    'https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/',
    'https://github.com/YuriCardosoSMD',
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn(
        spaceGrotesk.variable,
        ibmPlexSans.variable,
        ibmPlexMono.variable,
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
````

## File: src/app/not-found.tsx
````typescript
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Página não encontrada
      </h1>
      <p className="mt-3 text-base text-muted">
        O endereço acessado não existe ou foi movido para uma nova rota.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Voltar para o início</span>
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/projetos">
            <FolderGit2 size={15} aria-hidden="true" />
            <span>Ver projetos</span>
          </Link>
        </Button>
      </div>
    </main>
  );
}
````

## File: src/components/ai/portfolio-assistant.tsx
````typescript
'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import {
  AlertCircle,
  Bot,
  Loader2,
  Send,
  Square,
  Trash2,
  User,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { useAssistant } from '@/components/ai/assistant-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';

const SUGGESTED_QUESTIONS = {
  'pt-BR': [
    'Quais projetos Full Stack você já construiu?',
    'Qual sua stack principal?',
    'Me passe um resumo do seu perfil para recrutadores',
    'Quais são suas experiências profissionais e formação?',
  ],
  'en-US': [
    'What Full Stack projects have you built?',
    'What is your main tech stack?',
    'Give me a recruiter-ready summary of your profile',
    'What are your work experiences and education?',
  ],
} as const;

function parseErrorMessage(error: Error | undefined, isEn: boolean): string | null {
  if (!error) return null;
  const raw = error.message?.trim();
  if (!raw) {
    return isEn ? 'Unable to reach the assistant right now.' : 'Não foi possível consultar o assistente agora.';
  }
  try {
    const parsed = JSON.parse(raw) as { error?: unknown };
    if (typeof parsed.error === 'string' && parsed.error.trim().length > 0) {
      return parsed.error;
    }
  } catch {
    // Plain text message
  }
  return raw;
}

export function PortfolioAssistant() {
  const { open, setOpen } = useAssistant();
  const { language } = useLanguage();
  const isEn = language === 'en-US';
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const transport = useMemo(
    () => new DefaultChatTransport({ api: '/api/chat' }),
    [],
  );

  const { messages, sendMessage, setMessages, status, error, stop, clearError } = useChat({
    transport,
  });

  const isStreaming = status === 'submitted' || status === 'streaming';
  const errorText = parseErrorMessage(error, isEn);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming]);

  const handleSend = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isStreaming) return;
    clearError();
    void sendMessage({ text: trimmed });
    setInput('');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSend(input);
  };

  const suggestions = SUGGESTED_QUESTIONS[language];

  return (
    <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="flex h-full w-full flex-col gap-0 p-0 sm:max-w-md">
          <SheetHeader className="border-b border-line px-5 py-4 pr-14">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Bot size={16} aria-hidden="true" />
                </span>
                <div>
                  <SheetTitle className="text-base">
                    {isEn ? 'Portfolio Assistant' : 'Assistente do Portfólio'}
                  </SheetTitle>
                  <SheetDescription className="text-xs">
                    {isEn
                      ? 'Answers grounded on Yuri’s real projects & CV'
                      : 'Respostas baseadas nos projetos e currículo reais'}
                  </SheetDescription>
                </div>
              </div>
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    stop();
                    clearError();
                    setMessages([]);
                  }}
                  aria-label={isEn ? 'Clear conversation' : 'Limpar conversa'}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:text-ink"
                >
                  <Trash2 size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </SheetHeader>

          <div
            ref={scrollRef}
            className="flex-1 space-y-4 overflow-y-auto px-5 py-4"
            aria-live="polite"
          >
            {messages.length === 0 ? (
              <div className="space-y-4 py-2">
                <p className="text-sm leading-relaxed text-muted">
                  {isEn
                    ? 'Hi! Ask me anything about Yuri Cardoso’s projects, tech stack, experience, or availability.'
                    : 'Olá! Pergunte sobre os projetos, stack técnica, experiências profissionais, formação ou disponibilidade de Yuri Cardoso.'}
                </p>
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    {isEn ? 'Suggested questions' : 'Perguntas sugeridas'}
                  </p>
                  <div className="grid gap-2">
                    {suggestions.map((question) => (
                      <button
                        key={question}
                        type="button"
                        onClick={() => handleSend(question)}
                        className="cursor-pointer rounded-xl border border-line bg-surface px-3.5 py-2.5 text-left text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-canvas hover:text-accent"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              messages.map((message) => {
                const isUser = message.role === 'user';
                const textContent = message.parts
                  .filter((part): part is { type: 'text'; text: string } => part.type === 'text')
                  .map((part) => part.text)
                  .join('');

                if (!textContent) return null;

                return (
                  <div
                    key={message.id}
                    className={cn(
                      'flex items-start gap-2.5',
                      isUser ? 'flex-row-reverse' : 'flex-row',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border',
                        isUser
                          ? 'border-accent/30 bg-accent text-accent-ink'
                          : 'border-line bg-surface text-accent',
                      )}
                      aria-hidden="true"
                    >
                      {isUser ? <User size={13} /> : <Bot size={13} />}
                    </span>
                    <div
                      className={cn(
                        'max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed',
                        isUser
                          ? 'bg-accent text-accent-ink'
                          : 'border border-line bg-surface text-ink',
                      )}
                    >
                      {textContent}
                    </div>
                  </div>
                );
              })
            )}

            {isStreaming && (
              <div className="flex items-center gap-2 text-xs text-muted">
                <Loader2 size={14} className="animate-spin text-accent" aria-hidden="true" />
                <span>{isEn ? 'Generating response...' : 'Gerando resposta...'}</span>
              </div>
            )}

            {errorText && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
              >
                <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errorText}</span>
              </div>
            )}
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-line bg-surface px-4 py-3"
          >
            <Input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isEn ? 'Ask about projects, stack, CV...' : 'Pergunte sobre projetos, stack, CV...'
              }
              aria-label={isEn ? 'Ask the AI assistant' : 'Perguntar ao assistente de IA'}
              disabled={isStreaming}
              maxLength={2000}
              className="flex-1"
            />
            {isStreaming ? (
              <Button
                type="button"
                size="icon"
                variant="outline"
                onClick={() => stop()}
                aria-label={isEn ? 'Stop response' : 'Parar resposta'}
              >
                <Square size={14} aria-hidden="true" />
              </Button>
            ) : (
              <Button
                type="submit"
                size="icon"
                disabled={!input.trim()}
                aria-label={isEn ? 'Send question' : 'Enviar pergunta'}
              >
                <Send size={15} aria-hidden="true" />
              </Button>
            )}
          </form>
        </SheetContent>
      </Sheet>
  );
}
````

## File: src/components/layout/app-shell.tsx
````typescript
'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, type ReactNode } from 'react';
import { useAssistant } from '@/components/ai/assistant-context';
import { AssistantLauncher } from '@/components/ai/assistant-launcher';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';

const loadAssistant = () => import('@/components/ai/portfolio-assistant');
const PortfolioAssistant = dynamic(() => loadAssistant().then((mod) => mod.PortfolioAssistant), {
  ssr: false,
});
const CommandPalette = dynamic(
  () => import('@/components/command-palette').then((mod) => mod.CommandPalette),
  { ssr: false },
);

export function AppShell({ children }: { children: ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const { open: assistantOpen } = useAssistant();
  const [commandLoaded, setCommandLoaded] = useState(false);
  const [assistantLoaded, setAssistantLoaded] = useState(false);

  // Cada painel é baixado na primeira abertura e continua montado (mantém o histórico do chat).
  if (commandOpen && !commandLoaded) setCommandLoaded(true);
  if (assistantOpen && !assistantLoaded) setAssistantLoaded(true);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header onOpenCommand={() => setCommandOpen(true)} />
      <div className="flex-1">{children}</div>
      <Footer />
      {commandLoaded && <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />}
      <AssistantLauncher onIntent={() => void loadAssistant()} />
      {assistantLoaded && <PortfolioAssistant />}
    </div>
  );
}
````

## File: src/components/layout/Footer.tsx
````typescript
'use client';

import { FileDown } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/Logo';
import { SocialLinks } from '@/components/SocialLinks';
import { profile } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';
import { cn } from '@/lib/utils';

export function Footer() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();
  const year = new Date().getFullYear();
  const hideTopBorder = pathname === '/';

  return (
    <footer className={cn('bg-surface', !hideTopBorder && 'border-t border-line')}>
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-12 sm:px-6 sm:pb-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-2">
            <Logo size="sm" showName />
            <p className="max-w-md text-sm text-muted">{t('availability.status')}</p>
            <p className="text-xs text-muted">{t('footer.tagline')}</p>
          </div>

          <div className="flex flex-col items-start gap-4 md:items-end">
            <SocialLinks />
            <a
              href={resumeUrl}
              download
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-accent hover:underline"
            >
              <FileDown size={16} aria-hidden="true" />
              <span>{t('resume.download')}</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name} · {profile.city} · {t('footer.rights')}
          </p>
          <nav aria-label={t('nav.main')} className="flex flex-wrap gap-4">
            <Link href="/" className="hover:text-ink">
              {t('nav.home')}
            </Link>
            <Link href="/projetos" className="hover:text-ink">
              {t('nav.projects')}
            </Link>
            <Link href="/servicos" className="hover:text-ink">
              {t('nav.services')}
            </Link>
            <Link href="/sobre" className="hover:text-ink">
              {t('nav.about')}
            </Link>
            <Link href="/contato" className="hover:text-ink">
              {t('nav.contact')}
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
````

## File: src/components/layout/Header.tsx
````typescript
'use client';

import { FileDown, Menu, Search } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Logo } from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { AudienceSwitch } from '@/features/audience/AudienceSwitch';
import { useAudience } from '@/features/audience/audienceContext';
import { ThemeToggle } from '@/features/theme/ThemeToggle';
import { LanguageSwitch } from '@/i18n/LanguageSwitch';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';
import { cn } from '@/lib/utils';

interface HeaderProps {
  onOpenCommand: () => void;
}

const navItems = [
  { href: '/', labelKey: 'nav.home' as const },
  { href: '/projetos', labelKey: 'nav.projects' as const },
  { href: '/servicos', labelKey: 'nav.services' as const },
  { href: '/sobre', labelKey: 'nav.about' as const },
  { href: '/contato', labelKey: 'nav.contact' as const },
];

export function Header({ onOpenCommand }: HeaderProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();
  const { audience } = useAudience();

  const emphasizedPaths: Record<string, string[]> = {
    companies: ['/projetos', '/sobre'],
    freelance: ['/servicos', '/contato'],
  };

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-ink"
      >
        {t('skip.content')}
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          href="/"
          aria-label="Yuri Cardoso — início"
          className="inline-flex min-h-[44px] items-center rounded-lg pr-2 text-ink transition-opacity hover:opacity-80"
        >
          <Logo size="md" showName nameClassName="hidden whitespace-nowrap sm:inline" />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label={t('nav.main')} className="hidden items-center gap-1 lg:flex">
          {navItems.map(({ href, labelKey }) => {
            const active = isActive(href);
            const emphasized = emphasizedPaths[audience]?.includes(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-2.5 text-sm transition-colors xl:px-3.5',
                  active
                    ? 'bg-accent-soft font-semibold text-accent'
                    : emphasized
                      ? 'font-medium text-ink hover:bg-surface'
                      : 'text-muted hover:bg-surface hover:text-ink',
                )}
              >
                {t(labelKey)}
              </Link>
            );
          })}
        </nav>

        {/* Global controls */}
        <div className="flex items-center gap-2">
          <AudienceSwitch compact idSuffix="desktop-nav" className="hidden lg:inline-flex" />

          <button
            type="button"
            onClick={onOpenCommand}
            aria-label={t('command.trigger')}
            className="hidden min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-line-strong hover:bg-raised hover:text-ink lg:inline-flex"
          >
            <Search size={14} aria-hidden="true" />
            <kbd className="hidden xl:inline-block rounded border border-line bg-canvas px-1.5 py-0.5 font-mono text-[11px] text-muted">
              {t('command.shortcut')}
            </kbd>
          </button>

          <LanguageSwitch />
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label={t('nav.openMenu')}
            aria-expanded={mobileMenuOpen}
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:bg-raised lg:hidden"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile bottom-sheet navigation */}
      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="bottom" className="px-5 pb-6 pt-5">
          <SheetHeader className="border-b border-line pb-4">
            <SheetTitle className="flex items-center">
              <Logo size="sm" showName />
            </SheetTitle>
          </SheetHeader>

          <nav aria-label={t('nav.main')} className="mt-4 grid gap-1.5">
            {navItems.map(({ href, labelKey }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'flex min-h-[48px] items-center justify-between rounded-2xl px-4 text-base font-medium transition-colors',
                    active
                      ? 'bg-accent-soft text-accent'
                      : 'bg-surface text-ink hover:bg-canvas',
                  )}
                >
                  <span>{t(labelKey)}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 space-y-4 border-t border-line pt-5">
            <div>
              <p className="mb-2 text-xs font-medium text-muted">{t('audience.label')}</p>
              <AudienceSwitch idSuffix="mobile-nav" className="w-full justify-between" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LanguageSwitch />
                <ThemeToggle showLabel />
              </div>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCommand();
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-medium text-ink"
              >
                <Search size={15} aria-hidden="true" />
                <span>{t('command.trigger')}</span>
              </button>
            </div>

            <Button asChild variant="outline" className="w-full">
              <a href={resumeUrl} download>
                <FileDown size={16} aria-hidden="true" />
                <span>{t('resume.download')}</span>
              </a>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
````

## File: src/components/sections/about-view.tsx
````typescript
'use client';

import { Award, Briefcase, CalendarDays, FileDown, Globe, GraduationCap, MapPin } from 'lucide-react';
import Image from 'next/image';
import { SocialLinks } from '@/components/SocialLinks';
import { StackSection } from '@/components/StackSection';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { certificateGroups } from '@/data/certificates';
import { education } from '@/data/education';
import { events } from '@/data/events';
import { experiences } from '@/data/experiences';
import { profile } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';
import { cn } from '@/lib/utils';

export function AboutView() {
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      {/* Editorial Bio + Photo */}
      <section className="grid items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {t('about.page.title')}
          </h1>
          <div className="mt-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-ink">{t('about.bio.title')}</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>{t('about.bio.p1')}</p>
              <p>{t('about.bio.p2')}</p>
              <p>{t('about.bio.p3')}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
              <Button asChild>
                <a href={resumeUrl} download>
                  <FileDown size={16} aria-hidden="true" />
                  <span>{t('resume.download')}</span>
                </a>
              </Button>
              <SocialLinks />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-3xl border border-line bg-surface p-3">
            <Image
              src={profile.photoUrl}
              alt={t('about.photoAlt')}
              width={400}
              height={500}
              sizes="(max-width: 1024px) 100vw, 384px"
              priority
              className="aspect-[4/5] w-full rounded-2xl object-cover object-top"
            />
          </div>
        </div>
      </section>

      {/* Bento quick facts */}
      <section aria-label={t('about.bio.title')} className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <MapPin size={16} className="text-muted" aria-hidden="true" />
          <p className="mt-3 text-xs font-medium text-muted">{t('about.facts.locationLabel')}</p>
          <p className="mt-1 text-sm font-semibold text-ink">{t('about.facts.locationValue')}</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <span
            className="inline-block h-2.5 w-2.5 rounded-full bg-[#22c55e] dark:bg-[#4ade80]"
            aria-hidden="true"
          />
          <p className="mt-3 text-xs font-medium text-muted">{t('about.facts.availabilityLabel')}</p>
          <p className="mt-1 text-sm font-semibold text-ink">{t('availability.status')}</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <Globe size={16} className="text-muted" aria-hidden="true" />
          <p className="mt-3 text-xs font-medium text-muted">{t('about.facts.languagesLabel')}</p>
          <ul className="mt-1 space-y-1 text-sm font-semibold text-ink">
            <li>· {t('about.facts.languages.pt')}</li>
            <li>· {t('about.facts.languages.en')}</li>
            <li>· {t('about.facts.languages.esfr')}</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-5">
          <Briefcase size={16} className="text-muted" aria-hidden="true" />
          <p className="mt-3 text-xs font-medium text-muted">{t('about.facts.focusLabel')}</p>
          <p className="mt-1 text-sm font-semibold text-ink">{t('about.facts.focusValue')}</p>
        </div>
      </section>

      {/* Timeline: Experiences + Education */}
      <section aria-labelledby="about-timeline-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="about-timeline-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('about.timeline.title')}
        </h2>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-muted">
              <Briefcase size={15} aria-hidden="true" />
              <span>{t('about.timeline.kind.work')}</span>
            </h3>
            <div className="space-y-4 border-l-2 border-line-strong pl-5">
              {experiences.map((exp) => (
                <article
                  key={exp.key}
                  className={cn(
                    'rounded-2xl border bg-surface p-5',
                    exp.highlight ? 'border-accent/40 ring-1 ring-accent/20' : 'border-line',
                  )}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="flex flex-wrap items-center gap-2 font-display text-lg font-bold text-ink">
                      <span>{t(`experience.${exp.key}.role`)}</span>
                      {exp.current && (
                        <Badge variant="accent">{t('experience.badge.current')}</Badge>
                      )}
                    </h4>
                    <span className="text-xs text-muted">
                      {t(`experience.${exp.key}.period`)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-muted">{exp.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t(`experience.${exp.key}.description`)}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-muted">
              <GraduationCap size={15} aria-hidden="true" />
              <span>{t('about.timeline.kind.education')}</span>
            </h3>
            <div className="space-y-4 border-l-2 border-line-strong pl-5">
              {education.map((edu) => (
                <article key={edu.key} className="rounded-2xl border border-line bg-surface p-5">
                  <span className="text-xs text-muted">
                    {t(`education.${edu.key}.period`)}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-bold text-ink">
                    {t(`education.${edu.key}.course`)}
                  </h4>
                  <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stack with practical context */}
      <section aria-labelledby="about-stack-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="about-stack-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('home.stack.title')}
        </h2>
        <div className="mt-8">
          <StackSection />
        </div>
      </section>

      {/* Certifications & Events */}
      <section aria-labelledby="about-certs-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="about-certs-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('about.certifications.title')}
        </h2>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {certificateGroups.map(({ key, items }) => (
            <div key={key} className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-display text-base font-bold text-ink">
                {t(`certificate.${key}`)}
              </h3>
              <ul className="mt-4 space-y-3">
                {items.map((item) => {
                  const provider =
                    'key' in item.provider ? t(item.provider.key) : item.provider.text;
                  return (
                    <li
                      key={item.key}
                      className="flex items-start gap-3 rounded-xl bg-canvas/70 p-3"
                    >
                      <Award size={16} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-ink">{t(item.name)}</p>
                        <p className="mt-0.5 text-xs text-muted">{provider}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="mt-10 font-display text-xl font-bold text-ink">
          {t('about.events.title')}
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {events.map((item) => {
            const desc = 'key' in item.provider ? t(item.provider.key) : item.provider.text;
            return (
              <div
                key={item.key}
                className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5"
              >
                <CalendarDays size={18} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-ink">{t(item.name)}</p>
                  <p className="mt-0.5 text-xs text-muted">{desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
````

## File: src/components/sections/contact-form.tsx
````typescript
'use client';

import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useActionState, useEffect, useRef, useState } from 'react';
import { submitContactAction } from '@/actions/contact';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/i18n/languageContext';
import type { ContactActionState, ContactFieldName } from '@/lib/schemas/contact';

const initialState: ContactActionState = {
  status: 'idle',
};

function FieldError({
  id,
  errors,
}: {
  id: string;
  errors?: string[];
}) {
  if (!errors || errors.length === 0) return null;
  return (
    <p id={id} role="alert" className="text-xs font-medium text-destructive">
      {errors[0]}
    </p>
  );
}

export function ContactForm() {
  const { language, t } = useLanguage();
  const [state, formAction, isPending] = useActionState(submitContactAction, initialState);
  const [formKey, setFormKey] = useState(0);

  const isEn = language === 'en-US';
  const formRef = useRef<HTMLFormElement>(null);

  // Após um envio inválido, o foco vai para o primeiro campo com erro.
  useEffect(() => {
    if (state.fieldErrors) {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  const getFieldError = (field: ContactFieldName) => state.fieldErrors?.[field];

  const statusBannerMessage = (() => {
    if (state.status === 'idle') return null;

    if (state.code === 'sent') {
      return isEn
        ? 'Message sent successfully! I will get back to you soon.'
        : 'Mensagem enviada com sucesso! Responderei em breve.';
    }

    if (state.code === 'simulated') {
      return isEn
        ? 'Message validated in local mode (RESEND_API_KEY is not configured — simulated server send).'
        : 'Mensagem validada em modo local (RESEND_API_KEY não configurada — envio simulado no servidor).';
    }

    if (state.code === 'rate_limited') {
      return isEn
        ? 'Too many attempts in a short time. Please wait a few minutes and try again.'
        : 'Muitas tentativas em sequência. Aguarde alguns minutos e tente novamente.';
    }

    if (state.code === 'validation') {
      return isEn
        ? 'Please review the highlighted fields before submitting.'
        : 'Verifique os campos destacados antes de enviar.';
    }

    if (state.code === 'send_failed') {
      return isEn
        ? 'Could not send your message right now. Please try again or use direct email.'
        : 'Não foi possível enviar sua mensagem agora. Tente novamente ou use o e-mail direto.';
    }

    return state.message ?? null;
  })();

  const defaultValues = state.values;

  return (
    <form
      ref={formRef}
      key={state.status === 'success' ? `reset-${formKey}` : 'active'}
      action={formAction}
      onSubmit={() => {
        if (state.status === 'success') {
          setFormKey((k) => k + 1);
        }
      }}
      noValidate
      className="mt-6 space-y-4"
    >
      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          defaultValue=""
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-name">{t('contact.form.name')} *</Label>
          <Input
            id="contact-name"
            name="name"
            autoComplete="name"
            type="text"
            required
            defaultValue={defaultValues?.name ?? ''}
            placeholder={t('contact.form.namePlaceholder')}
            aria-invalid={Boolean(getFieldError('name'))}
            aria-describedby={getFieldError('name') ? 'contact-name-error' : undefined}
          />
          <FieldError id="contact-name-error" errors={getFieldError('name')} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-email">E-mail *</Label>
          <Input
            id="contact-email"
            name="email"
            autoComplete="email"
            type="email"
            required
            defaultValue={defaultValues?.email ?? ''}
            placeholder={isEn ? 'you@company.com' : 'voce@empresa.com'}
            aria-invalid={Boolean(getFieldError('email'))}
            aria-describedby={getFieldError('email') ? 'contact-email-error' : undefined}
          />
          <FieldError id="contact-email-error" errors={getFieldError('email')} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="contact-subject">{isEn ? 'Subject' : 'Assunto'} *</Label>
          <Input
            id="contact-subject"
            name="subject"
            type="text"
            required
            defaultValue={defaultValues?.subject ?? ''}
            placeholder={
              isEn
                ? 'e.g. Full-stack role or web project'
                : 'Ex.: Vaga Full Stack ou projeto web'
            }
            aria-invalid={Boolean(getFieldError('subject'))}
            aria-describedby={getFieldError('subject') ? 'contact-subject-error' : undefined}
          />
          <FieldError id="contact-subject-error" errors={getFieldError('subject')} />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="contact-company">{t('contact.form.company')}</Label>
          <Input
            id="contact-company"
            name="company"
            autoComplete="organization"
            type="text"
            defaultValue={defaultValues?.company ?? ''}
            placeholder={t('contact.form.companyPlaceholder')}
            aria-invalid={Boolean(getFieldError('company'))}
            aria-describedby={getFieldError('company') ? 'contact-company-error' : undefined}
          />
          <FieldError id="contact-company-error" errors={getFieldError('company')} />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-timeline">{t('contact.form.timeline')}</Label>
        <Input
          id="contact-timeline"
          name="timeline"
          type="text"
          defaultValue={defaultValues?.timeline ?? ''}
          placeholder={t('contact.form.timelinePlaceholder')}
          aria-invalid={Boolean(getFieldError('timeline'))}
          aria-describedby={getFieldError('timeline') ? 'contact-timeline-error' : undefined}
        />
        <FieldError id="contact-timeline-error" errors={getFieldError('timeline')} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="contact-message">{t('contact.form.message')} *</Label>
        <Textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          defaultValue={defaultValues?.message ?? ''}
          placeholder={t('contact.form.messagePlaceholder')}
          aria-invalid={Boolean(getFieldError('message'))}
          aria-describedby={getFieldError('message') ? 'contact-message-error' : undefined}
        />
        <FieldError id="contact-message-error" errors={getFieldError('message')} />
      </div>

      {statusBannerMessage && (
        <div
          role={state.status === 'error' ? 'alert' : 'status'}
          aria-live="polite"
          className={
            state.status === 'success'
              ? 'flex items-start gap-2.5 rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-xs font-medium text-accent'
              : 'flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-xs font-medium text-destructive'
          }
        >
          {state.status === 'success' ? (
            <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
          )}
          <span>{statusBannerMessage}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 size={15} className="animate-spin" aria-hidden="true" />
              <span>{isEn ? 'Sending...' : 'Enviando...'}</span>
            </>
          ) : (
            <>
              <Send size={15} aria-hidden="true" />
              <span>{isEn ? 'Send message' : 'Enviar mensagem'}</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
````

## File: src/components/sections/contact-view.tsx
````typescript
'use client';

import { Check, Clock, Copy, FileDown, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { SocialLinks } from '@/components/SocialLinks';
import { ContactForm } from '@/components/sections/contact-form';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/profile';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';

export function ContactView() {
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {t('contact.page.title')}
        </h1>
      </header>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-display text-xl font-bold text-ink">
              {t('contact.direct.title')}
            </h2>

            <div className="mt-5 rounded-xl border border-line bg-canvas p-4">
              <div className="flex items-center gap-2 text-xs font-medium text-muted">
                <Mail size={14} aria-hidden="true" />
                <span>{t('social.email')}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-sm font-medium text-ink hover:text-accent"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  {copiedEmail ? (
                    <Check size={14} className="text-accent" aria-hidden="true" />
                  ) : (
                    <Copy size={14} aria-hidden="true" />
                  )}
                  <span>{t('social.copyEmail')}</span>
                </button>
              </div>
              <p
                role="status"
                aria-live="polite"
                className="mt-2 min-h-[1rem] text-xs font-medium text-accent"
              >
                {copiedEmail ? t('social.copied') : ''}
              </p>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium text-muted">{t('contact.direct.alternatives')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Linkedin size={14} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-canvas px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <MessageCircle size={14} aria-hidden="true" />
                  <span>WhatsApp · {profile.whatsappDisplay}</span>
                </a>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-muted">
              <p className="flex items-center gap-2.5">
                <MapPin size={15} className="shrink-0 text-muted" aria-hidden="true" />
                <span>{profile.city}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock size={15} className="shrink-0 text-muted" aria-hidden="true" />
                <span>{t('contact.direct.timezone')}</span>
              </p>
              <p className="text-xs">{t('contact.direct.response')}</p>
            </div>

            <div className="mt-6 space-y-4 border-t border-line pt-5">
              <SocialLinks />
              <Button asChild variant="outline" className="w-full">
                <a href={resumeUrl} download>
                  <FileDown size={15} aria-hidden="true" />
                  <span>{t('resume.download')}</span>
                </a>
              </Button>
            </div>
          </div>
        </aside>

        {/* Full Stack Contact Form (React 19 useActionState + Zod + Server Action + Resend) */}
        <section
          aria-labelledby="contact-form-heading"
          className="rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7"
        >
          <h2 id="contact-form-heading" className="font-display text-xl font-bold text-ink">
            {t('contact.form.title')}
          </h2>

          <ContactForm />
        </section>
      </div>
    </main>
  );
}
````

## File: src/components/sections/home-sections.tsx
````typescript
'use client';

import { ArrowRight, Briefcase, Check, Clock, FileDown, GraduationCap, Layers } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import Link from 'next/link';
import { HeroPhoto } from '@/components/HeroPhoto';
import { LivingSchematic } from '@/components/LivingSchematic';
import { SocialLinks } from '@/components/SocialLinks';
import { StackSection } from '@/components/StackSection';
import { ToolsStrip } from '@/components/ToolsStrip';
import { TestimonialsSection } from '@/components/TestimonialsSection';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { education } from '@/data/education';
import { experiences } from '@/data/experiences';
import { profile } from '@/data/profile';
import { featuredProjects } from '@/data/projects';
import { processSteps, serviceOffers } from '@/data/services';
import { AudienceSwitch } from '@/features/audience/AudienceSwitch';
import { useAudience } from '@/features/audience/audienceContext';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';
import { cn } from '@/lib/utils';

export function HomeSections() {
  const { audience } = useAudience();
  const { t } = useLanguage();
  const resumeUrl = useResumeUrl();

  const leadProject = featuredProjects[0];
  const secondaryProjects = featuredProjects.slice(1, 3);
  const showHeroPhoto =
    profile.heroVisual === 'photo' && Boolean(profile.photoUrl.trim());

  const FeaturedProjectsBlock = (
    <section aria-labelledby="home-featured-heading" className="bg-canvas py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="home-featured-heading"
              className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {t('home.featured.title')}
            </h2>
          </div>
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/projetos">
              <span>{t('home.featured.all')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* Asymmetric 12-col layout: 7 cols lead + 5 cols stacked secondary (equal row height) */}
        <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {leadProject && (
            <ProjectCard
              project={leadProject}
              priority
              className="h-full lg:col-span-7 lg:p-6"
            />
          )}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:grid-rows-2">
            {secondaryProjects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                compact
                visualClassName="lg:aspect-[2.35/1]"
                className="h-full"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );

  const StackBlock = (
    <section aria-labelledby="home-stack-heading" className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-14">
          <ToolsStrip />
        </div>
        <div className="max-w-2xl">
          <h2
            id="home-stack-heading"
            className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            {t('home.stack.title')}
          </h2>
        </div>
        <div className="mt-8">
          <StackSection />
        </div>
      </div>
    </section>
  );

  const TrajectoryBlock = (
    <section aria-labelledby="home-trajectory-heading" className="bg-canvas py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="home-trajectory-heading"
              className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {t('home.trajectory.title')}
            </h2>
          </div>
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/sobre">
              <span>{t('home.trajectory.more')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <Briefcase size={15} aria-hidden="true" />
              <span>{t('about.timeline.kind.work')}</span>
            </div>
            <ul className="mt-4 space-y-4">
              {experiences.slice(0, 2).map((exp) => (
                <li
                  key={exp.key}
                  className={cn(
                    'border-l-2 pl-4',
                    exp.highlight ? 'border-accent' : 'border-line-strong',
                  )}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="flex flex-wrap items-center gap-2 text-sm font-bold text-ink">
                      <span>{t(`experience.${exp.key}.role`)}</span>
                      {exp.current && (
                        <Badge variant="accent">{t('experience.badge.current')}</Badge>
                      )}
                    </h3>
                    <span className="text-xs text-muted">
                      {t(`experience.${exp.key}.period`)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-muted">{exp.company}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted">
              <GraduationCap size={15} aria-hidden="true" />
              <span>{t('about.timeline.kind.education')}</span>
            </div>
            <ul className="mt-4 space-y-4">
              {education.map((edu) => (
                <li key={edu.key} className="border-l-2 border-line-strong pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-ink">
                      {t(`education.${edu.key}.course`)}
                    </h3>
                    <span className="text-xs text-muted">
                      {t(`education.${edu.key}.period`)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-muted">{edu.institution}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );

  const ServicesBlock = (
    <section aria-labelledby="home-services-heading" className="bg-surface py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="home-services-heading"
              className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              {t('home.services.title')}
            </h2>
          </div>
          <Button asChild variant="outline" className="w-fit shrink-0">
            <Link href="/servicos">
              <span>{t('home.services.all')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {serviceOffers.map((offer) => (
            <div
              key={offer.id}
              className="flex flex-col justify-between rounded-2xl border border-line bg-raised p-6"
            >
              <div>
                <Layers size={18} className="text-muted" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg font-bold text-ink">
                  {t(offer.titleKey)}
                </h3>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-muted">
                    <Clock size={11} className="text-muted" aria-hidden="true" />
                    <span>{t(offer.timelineKey)}</span>
                  </span>
                  {offer.startingPrice?.trim() && (
                    <span className="inline-flex items-center rounded-full border border-line bg-canvas px-2.5 py-0.5 text-[11px] font-medium text-ink">
                      {t('services.startingFromLabel')} {offer.startingPrice}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{t(offer.forKey)}</p>
                <ul className="mt-4 space-y-2 border-t border-line pt-4 text-xs text-ink">
                  {offer.deliverablesKeys.map((delKey) => (
                    <li key={delKey} className="flex items-start gap-2">
                      <Check size={14} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                      <span className="leading-relaxed">{t(delKey)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* 4-step workflow */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-line bg-canvas p-5"
            >
              <span className="font-display text-xs font-bold text-muted">{step.number}</span>
              <h3 className="mt-2 font-display text-base font-bold text-ink">
                {t(step.titleKey)}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{t(step.descKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

  const ContactCtaBlock = (
    <section
      aria-labelledby="home-contact-heading"
      className="bg-brand-900 py-24 dark:bg-brand-950"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2
            id="home-contact-heading"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            {t('home.contact.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-brand-100 sm:text-base">
            {t(`home.contact.subtitle.${audience}` as const)}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contato"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-brand-900 shadow-xs transition-colors duration-150 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{t('home.contact.cta')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <a
            href={resumeUrl}
            download
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-brand-300/40 bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <FileDown size={15} aria-hidden="true" />
            <span>{t('resume.download')}</span>
          </a>
        </div>
      </div>
    </section>
  );

  return (
    <main id="main-content" tabIndex={-1}>
      {/* Hero section — single orchestrated entrance + masked background grid */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="rise-in lg:col-span-8">
              {/* Abaixo de lg o header não mostra o seletor, então ele aparece aqui. */}
              <AudienceSwitch compact className="mb-5 lg:hidden" />

              <p className="text-base font-semibold text-muted sm:text-lg">{profile.name}</p>

              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={audience}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-6xl">
                    {t(`hero.headline.${audience}` as const)}
                  </h1>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                    {t(`hero.sub.${audience}` as const)}
                  </p>
                </m.div>
              </AnimatePresence>

              <div className="mt-8 flex flex-wrap gap-3">
                {audience === 'companies' ? (
                  <>
                    <Button asChild>
                      <Link href="/projetos">
                        <span>{t('hero.cta.primary.companies')}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <a href={resumeUrl} download>
                        <FileDown size={15} aria-hidden="true" />
                        <span>{t('hero.cta.secondary.companies')}</span>
                      </a>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild>
                      <Link href="/contato">
                        <span>{t('hero.cta.primary.freelance')}</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/servicos">
                        <span>{t('hero.cta.secondary.freelance')}</span>
                      </Link>
                    </Button>
                  </>
                )}
              </div>

              <SocialLinks className="mt-8" />
            </div>

            <div className="rise-in rise-in-delayed lg:col-span-4">
              {showHeroPhoto ? <HeroPhoto priority /> : <LivingSchematic />}
            </div>
          </div>
        </div>
      </section>

      <div>
        {audience === 'companies' ? (
          <>
            <div className="rise-in rise-in-delayed">{FeaturedProjectsBlock}</div>
            {StackBlock}
            {TrajectoryBlock}
            <TestimonialsSection />
            {ContactCtaBlock}
          </>
        ) : (
          <>
            <div className="rise-in rise-in-delayed">{ServicesBlock}</div>
            {FeaturedProjectsBlock}
            <TestimonialsSection />
            {ContactCtaBlock}
          </>
        )}
      </div>
    </main>
  );
}
````

## File: src/components/sections/project-detail.tsx
````typescript
'use client';

import { ArrowLeft, ArrowRight, Code2, ExternalLink, Info, Target } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ProjectVisual } from '@/features/projects/previews/ProjectVisual';
import { useLanguage } from '@/i18n/languageContext';
import type { Project } from '@/types';

interface ProjectDetailViewProps {
  project: Project;
}

export function ProjectDetailView({ project }: ProjectDetailViewProps) {
  const { t } = useLanguage();
  const isComingSoon = project.status === 'coming-soon';

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/projetos"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        <span>{t('nav.projects')}</span>
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={isComingSoon ? 'signal' : 'accent'}>
            {isComingSoon ? t('projects.status.comingSoon') : t('projects.status.published')}
          </Badge>
          {project.aiUsage && (
            <Badge variant="secondary">{t(`projects.aiUsage.${project.aiUsage}`)}</Badge>
          )}
          <span className="text-xs text-muted">{project.year}</span>
        </div>

        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          {t(project.titleKey)}
        </h1>

        <p className="mt-3 text-base leading-relaxed text-muted">{t(project.summaryKey)}</p>
      </header>

      <div className="mt-8">
        <ProjectVisual project={project} priority />
      </div>

      {isComingSoon && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-dashed border-signal-ink/40 bg-signal-soft p-4 text-sm text-ink">
          <Info size={18} className="mt-0.5 shrink-0 text-signal-ink" aria-hidden="true" />
          <p className="leading-relaxed">{t('projects.drawer.comingSoonNotice')}</p>
        </div>
      )}

      <div className="mt-8 space-y-8">
        <section>
          <h2 className="font-display text-lg font-bold text-ink">
            {isComingSoon ? t('projects.drawer.proposal') : t('projects.drawer.problem')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t(project.problemKey)}
          </p>
        </section>

        {project.aiUsage && (
          <section className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="font-display text-lg font-bold text-ink">
              {t('projects.aiUsage.label')}: {t(`projects.aiUsage.${project.aiUsage}`)}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
              {t(`projects.aiUsage.${project.aiUsage}.desc`)}
            </p>
          </section>
        )}

        <section>
          <h2 className="font-display text-lg font-bold text-ink">{t('projects.drawer.role')}</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t(project.roleKey)}
          </p>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink">
            {t('projects.drawer.architecture')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
            {t(project.architectureNoteKey)}
          </p>

          {/* Architecture node flow */}
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-surface p-4">
            {project.architectureNodes.map((node, index) => (
              <div key={node} className="flex items-center gap-2">
                <span className="rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-ink">
                  {node}
                </span>
                {index < project.architectureNodes.length - 1 && (
                  <ArrowRight size={13} className="text-muted" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-display text-lg font-bold text-ink">
            {t('projects.drawer.highlights')}
          </h2>
          <ul className="mt-3 space-y-2.5 text-sm text-muted sm:text-base">
            {project.highlightsKeys.map((key) => (
              <li key={key} className="flex items-start gap-2.5">
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{t(key)}</span>
              </li>
            ))}
          </ul>
        </section>

        {project.resultsKeys && project.resultsKeys.length > 0 && (
          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-ink">
              <Target size={16} className="text-accent" aria-hidden="true" />
              <span>{t('projects.drawer.results')}</span>
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted sm:text-base">
              {project.resultsKeys.map((key) => (
                <li key={key} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{t(key)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <h2 className="font-display text-lg font-bold text-ink">{t('projects.drawer.stack')}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techSlugs.map((techSlug) => (
              <Link
                key={techSlug}
                href={`/projetos?tech=${encodeURIComponent(techSlug)}`}
                className="inline-flex min-h-[36px] items-center rounded-full border border-line bg-surface px-3.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent"
              >
                #{techSlug}
              </Link>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
        {project.demoUrl && (
          <Button asChild>
            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} aria-hidden="true" />
              <span>{t('projects.action.demo')}</span>
            </a>
          </Button>
        )}

        {project.liveUrl && !project.demoUrl && (
          <Button asChild>
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={15} aria-hidden="true" />
              <span>{t('projects.action.demo')}</span>
            </a>
          </Button>
        )}

        {project.repoUrl && (
          <Button asChild variant="outline">
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              <Code2 size={15} aria-hidden="true" />
              <span>{t('projects.action.code')}</span>
            </a>
          </Button>
        )}

        {isComingSoon && (
          <Button asChild>
            <Link href="/contato">
              <span>{t('projects.drawer.discussIdea')}</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Button>
        )}
      </footer>
    </main>
  );
}
````

## File: src/components/sections/projects-catalog.tsx
````typescript
'use client';

import { X } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { projects } from '@/data/projects';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { ProjectAiUsage, ProjectCategory, ProjectStatus } from '@/types';

const VALID_CATEGORIES = new Set<ProjectCategory>([
  'web-fullstack',
  'ai-automation',
  'data',
  'interactive',
]);

const VALID_STATUSES = new Set<ProjectStatus>(['published', 'coming-soon']);

const VALID_AI_USAGES = new Set<ProjectAiUsage>(['manual', 'assisted', 'ai-led']);

const aiUsageOptions: {
  value: ProjectAiUsage | 'all';
  labelKey:
    | 'projects.filter.ai.all'
    | 'projects.aiUsage.manual'
    | 'projects.aiUsage.assisted'
    | 'projects.aiUsage.ai-led';
}[] = [
  { value: 'all', labelKey: 'projects.filter.ai.all' },
  { value: 'manual', labelKey: 'projects.aiUsage.manual' },
  { value: 'assisted', labelKey: 'projects.aiUsage.assisted' },
  { value: 'ai-led', labelKey: 'projects.aiUsage.ai-led' },
];

const categoryOptions: {
  value: ProjectCategory | 'all';
  labelKey:
    | 'projects.filter.all'
    | 'projects.filter.cat.web'
    | 'projects.filter.cat.ai'
    | 'projects.filter.cat.data'
    | 'projects.filter.cat.interactive';
}[] = [
  { value: 'all', labelKey: 'projects.filter.all' },
  { value: 'web-fullstack', labelKey: 'projects.filter.cat.web' },
  { value: 'ai-automation', labelKey: 'projects.filter.cat.ai' },
  { value: 'data', labelKey: 'projects.filter.cat.data' },
  { value: 'interactive', labelKey: 'projects.filter.cat.interactive' },
];

const statusOptions: {
  value: ProjectStatus | 'all';
  labelKey:
    | 'projects.filter.status.all'
    | 'projects.filter.status.published'
    | 'projects.filter.status.comingSoon';
}[] = [
  { value: 'all', labelKey: 'projects.filter.status.all' },
  { value: 'published', labelKey: 'projects.filter.status.published' },
  { value: 'coming-soon', labelKey: 'projects.filter.status.comingSoon' },
];

export function ProjectsCatalog() {
  return <CatalogView searchParams={useSearchParams()} />;
}

/** Catálogo sem filtros: é o que vai no HTML estático, antes de a URL ser lida no navegador. */
export function ProjectsCatalogFallback() {
  return <CatalogView searchParams={new URLSearchParams()} />;
}

function CatalogView({ searchParams }: { searchParams: Pick<URLSearchParams, 'get'> }) {
  const { t } = useLanguage();
  const router = useRouter();
  const [showAllLab, setShowAllLab] = useState(false);

  const rawCategory = searchParams.get('cat');
  const rawStatus = searchParams.get('status');
  const rawTech = searchParams.get('tech');
  const rawAi = searchParams.get('ia');

  const category: ProjectCategory | 'all' =
    rawCategory && VALID_CATEGORIES.has(rawCategory as ProjectCategory)
      ? (rawCategory as ProjectCategory)
      : 'all';

  const status: ProjectStatus | 'all' =
    rawStatus && VALID_STATUSES.has(rawStatus as ProjectStatus)
      ? (rawStatus as ProjectStatus)
      : 'all';

  const tech = rawTech ? rawTech.trim().toLowerCase() : null;

  const aiUsage: ProjectAiUsage | 'all' =
    rawAi && VALID_AI_USAGES.has(rawAi as ProjectAiUsage) ? (rawAi as ProjectAiUsage) : 'all';

  const updateFilters = (next: {
    category?: ProjectCategory | 'all';
    status?: ProjectStatus | 'all';
    tech?: string | null;
    aiUsage?: ProjectAiUsage | 'all';
  }) => {
    const nextCat = next.category !== undefined ? next.category : category;
    const nextStatus = next.status !== undefined ? next.status : status;
    const nextTech = next.tech !== undefined ? next.tech : tech;
    const nextAi = next.aiUsage !== undefined ? next.aiUsage : aiUsage;

    const params = new URLSearchParams();
    if (nextCat !== 'all') params.set('cat', nextCat);
    if (nextStatus !== 'all') params.set('status', nextStatus);
    if (nextTech) params.set('tech', nextTech);
    if (nextAi !== 'all') params.set('ia', nextAi);

    const qs = params.toString();
    router.replace(qs ? `/projetos?${qs}` : '/projetos', { scroll: false });
  };

  const filtered = projects.filter((project) => {
    if (category !== 'all' && !project.categories.includes(category)) {
      return false;
    }
    if (status !== 'all' && project.status !== status) {
      return false;
    }
    if (tech && !project.techSlugs.includes(tech)) {
      return false;
    }
    if (aiUsage !== 'all' && project.aiUsage !== aiUsage) {
      return false;
    }
    return true;
  });

  const publishedProjects = filtered.filter((p) => p.tier === 'case-study');
  const inProgressProjects = filtered.filter(
    (p) => p.tier === 'concept' || p.status === 'coming-soon',
  );
  const allLabProjects = filtered.filter((p) => p.tier === 'lab');

  const hasFilters =
    category !== 'all' || status !== 'all' || Boolean(tech) || aiUsage !== 'all';

  const labProjects =
    hasFilters || showAllLab
      ? allLabProjects
      : allLabProjects.filter((p) => p.labFeatured);

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {t('projects.page.title')}
        </h1>
      </header>

      {/* Filter bars — horizontally scrollable on narrow touch screens */}
      <div className="mt-8 space-y-3">
        <div
          role="group"
          aria-label={t('projects.filter.category')}
          className="flex gap-2 overflow-x-auto pb-1"
        >
          {categoryOptions.map(({ value, labelKey }) => {
            const active = category === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => updateFilters({ category: value })}
                className={cn(
                  'inline-flex min-h-[44px] shrink-0 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-colors',
                  active
                    ? 'border-accent bg-accent text-accent-ink'
                    : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink',
                )}
              >
                {t(labelKey)}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label={t('projects.filter.status')}
            className="flex flex-wrap gap-2"
          >
            {statusOptions.map(({ value, labelKey }) => {
              const active = status === value;
              return (
                <button
                  key={value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => updateFilters({ status: value })}
                  className={cn(
                    'inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-xs font-medium transition-colors',
                    active
                      ? 'border-ink bg-ink text-canvas'
                      : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink',
                  )}
                >
                  {t(labelKey)}
                </button>
              );
            })}
          </div>

          {tech && (
            <button
              type="button"
              onClick={() => updateFilters({ tech: null })}
              aria-label={t('projects.filter.clearTech')}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-3.5 font-mono text-xs font-medium text-accent hover:bg-accent hover:text-accent-ink"
            >
              <span>
                {t('projects.filter.activeTech')} #{tech}
              </span>
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="group"
          aria-label={t('projects.filter.aiUsage')}
          className="flex flex-wrap items-center gap-2"
        >
          <span className="mr-1 text-xs font-semibold text-muted">
            {t('projects.aiUsage.label')}:
          </span>
          {aiUsageOptions.map(({ value, labelKey }) => {
            const active = aiUsage === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                title={value === 'all' ? undefined : t(`projects.aiUsage.${value}.desc`)}
                onClick={() => updateFilters({ aiUsage: value })}
                className={cn(
                  'inline-flex min-h-[44px] cursor-pointer items-center rounded-full border px-4 text-xs font-medium transition-colors',
                  active
                    ? 'border-ink bg-ink text-canvas'
                    : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink',
                )}
              >
                {t(labelKey)}
              </button>
            );
          })}
        </div>

        {aiUsage !== 'all' && (
          <p className="max-w-3xl text-xs leading-relaxed text-muted" aria-live="polite">
            {t(`projects.aiUsage.${aiUsage}.desc`)}
          </p>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-12 text-center">
          <p className="text-sm text-muted">{t('projects.empty')}</p>
          {hasFilters && (
            <Button
              variant="outline"
              onClick={() =>
                updateFilters({ category: 'all', status: 'all', tech: null, aiUsage: 'all' })
              }
              className="mt-4"
            >
              {t('projects.filter.reset')}
            </Button>
          )}
        </div>
      ) : (
        <div className="mt-10 space-y-14">
          {publishedProjects.length > 0 && (
            <section aria-labelledby="projects-featured-heading">
              <h2
                id="projects-featured-heading"
                className="font-display text-xl font-bold text-ink sm:text-2xl"
              >
                {t('projects.section.featured')}
              </h2>
              <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {publishedProjects.map((project, index) => (
                  <ProjectCard key={project.slug} project={project} priority={index === 0} />
                ))}
              </div>
            </section>
          )}

          {inProgressProjects.length > 0 && (
            <section
              aria-labelledby="projects-in-progress-heading"
              className="border-t border-line pt-12"
            >
              <div className="rounded-3xl border border-dashed border-line-strong bg-surface/40 p-5 sm:p-7">
                <h2
                  id="projects-in-progress-heading"
                  className="font-display text-lg font-bold text-ink sm:text-xl"
                >
                  {t('projects.section.inProgress')}
                </h2>
                <p className="mt-1.5 text-sm text-muted">
                  {t('projects.section.inProgressSubtitle')}
                </p>
                <div className="mt-5 grid gap-5 opacity-95 md:grid-cols-2">
                  {inProgressProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} compact />
                  ))}
                </div>
              </div>
            </section>
          )}

          {allLabProjects.length > 0 && (
            <section aria-labelledby="projects-lab-heading" className="border-t border-line pt-12">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2
                    id="projects-lab-heading"
                    className="font-display text-xl font-bold text-ink sm:text-2xl"
                  >
                    {t('projects.section.lab')}
                  </h2>
                  <p className="mt-1.5 text-sm text-muted">{t('projects.section.labSubtitle')}</p>
                </div>

                {!hasFilters && allLabProjects.length > 5 && (
                  <div
                    role="group"
                    aria-label={t('projects.section.lab')}
                    className="inline-flex w-fit items-center gap-1 rounded-full border border-line bg-surface p-1"
                  >
                    <button
                      type="button"
                      aria-pressed={!showAllLab}
                      onClick={() => setShowAllLab(false)}
                      className={cn(
                        'min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors',
                        !showAllLab
                          ? 'bg-accent text-accent-ink'
                          : 'text-muted hover:text-ink',
                      )}
                    >
                      {t('projects.lab.featured')} ({allLabProjects.filter((p) => p.labFeatured).length})
                    </button>
                    <button
                      type="button"
                      aria-pressed={showAllLab}
                      onClick={() => setShowAllLab(true)}
                      className={cn(
                        'min-h-[36px] cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors',
                        showAllLab
                          ? 'bg-accent text-accent-ink'
                          : 'text-muted hover:text-ink',
                      )}
                    >
                      {t('projects.lab.all')} ({allLabProjects.length})
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {labProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} compact />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
````

## File: src/components/sections/services-view.tsx
````typescript
'use client';

import { ArrowRight, Check, ChevronDown, Clock, Layers } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { projects } from '@/data/projects';
import { processSteps, serviceFaqs, serviceOffers } from '@/data/services';
import { useLanguage } from '@/i18n/languageContext';

export function ServicesView() {
  const { t } = useLanguage();

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {t('services.page.title')}
        </h1>
      </header>

      {/* 3 Offers */}
      <section aria-label={t('services.page.title')} className="mt-10 grid gap-6 lg:grid-cols-3">
        {serviceOffers.map((offer) => (
          <article
            key={offer.id}
            className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-muted">
                <Layers size={18} aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-ink">
                {t(offer.titleKey)}
              </h2>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-muted">
                  <Clock size={12} className="text-muted" aria-hidden="true" />
                  <span>
                    {t('services.timelineLabel')}: {t(offer.timelineKey)}
                  </span>
                </span>
                {offer.startingPrice?.trim() && (
                  <span className="inline-flex items-center rounded-full border border-line bg-canvas px-3 py-1 text-xs font-medium text-ink">
                    {t('services.startingFromLabel')} {offer.startingPrice}
                  </span>
                )}
              </div>

              <div className="mt-4">
                <h3 className="text-xs font-semibold text-muted">
                  {t('services.audienceLabel')}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{t(offer.forKey)}</p>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <h3 className="text-xs font-semibold text-ink">
                  {t('services.deliverablesLabel')}
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-muted">
                  {offer.deliverablesKeys.map((key) => (
                    <li key={key} className="flex items-start gap-2">
                      <Check size={15} className="mt-0.5 shrink-0 text-muted" aria-hidden="true" />
                      <span className="leading-relaxed">{t(key)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-4">
              <p className="text-xs font-medium text-muted">{t('services.examplesLabel')}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {offer.relatedProjectSlugs.map((slug) => {
                  const proj = projects.find((item) => item.slug === slug);
                  if (!proj) return null;
                  return (
                    <Link
                      key={slug}
                      href={`/projetos/${slug}`}
                      className="inline-flex min-h-[36px] items-center rounded-full border border-line bg-canvas px-3 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      {t(proj.titleKey)}
                    </Link>
                  );
                })}
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Process */}
      <section aria-labelledby="services-process-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="services-process-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('services.process.title')}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
          {t('services.process.subtitle')}
        </p>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <li key={step.number} className="rounded-2xl border border-line bg-surface p-6">
              <span className="font-display text-sm font-bold text-muted">{step.number}</span>
              <h3 className="mt-2 font-display text-lg font-bold text-ink">
                {t(step.titleKey)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t(step.descKey)}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section aria-labelledby="services-faq-heading" className="mt-16 border-t border-line pt-14">
        <h2
          id="services-faq-heading"
          className="font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl"
        >
          {t('services.faq.title')}
        </h2>

        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {serviceFaqs.map((faq) => (
            <details
              key={faq.id}
              className="group rounded-2xl border border-line bg-surface p-5 open:bg-raised"
            >
              <summary className="flex min-h-[36px] cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-ink">
                <span>{t(faq.questionKey)}</span>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-muted transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{t(faq.answerKey)}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-3xl border border-line bg-surface p-8 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold text-ink">{t('services.cta.title')}</h2>
          <p className="mt-1 text-sm text-muted">{t('contact.direct.response')}</p>
        </div>
        <Button asChild>
          <Link href="/contato">
            <span>{t('services.cta.button')}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </main>
  );
}
````

## File: src/components/ui/dialog.tsx
````typescript
'use client';

import * as React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const Dialog = DialogPrimitive.Root;
const DialogTrigger = DialogPrimitive.Trigger;
const DialogPortal = DialogPrimitive.Portal;
const DialogClose = DialogPrimitive.Close;

function DialogOverlay({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        'fixed inset-0 z-50 bg-black/55 backdrop-blur-xs',
        className,
      )}
      {...props}
    />
  );
}

function DialogContent({
  className,
  children,
  hideClose = false,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> & { hideClose?: boolean }) {
  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-line bg-raised p-6 text-ink shadow-xl focus:outline-none',
          className,
        )}
        {...props}
      >
        {children}
        {!hideClose && (
          <DialogPrimitive.Close
            aria-label="Fechar"
            className="absolute right-4 top-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

function DialogHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn('flex flex-col space-y-1.5 text-left', className)} {...props} />
  );
}

function DialogFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn('flex flex-col-reverse gap-2 sm:flex-row sm:justify-end', className)}
      {...props}
    />
  );
}

function DialogTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>) {
  return (
    <DialogPrimitive.Title
      className={cn('font-display text-lg font-bold leading-none tracking-tight text-ink', className)}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      className={cn('text-sm text-muted', className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogClose,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
};
````

## File: src/components/ui/input.tsx
````typescript
import * as React from 'react';
import { cn } from '@/lib/utils';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      className={cn(
        'flex min-h-[44px] w-full rounded-xl border border-field bg-canvas px-3.5 py-2 text-sm text-ink transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted focus-visible:border-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
````

## File: src/components/ui/textarea.tsx
````typescript
import * as React from 'react';
import { cn } from '@/lib/utils';

function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
  return (
    <textarea
      className={cn(
        'flex min-h-[120px] w-full rounded-xl border border-field bg-canvas p-3.5 text-sm text-ink transition-colors placeholder:text-muted focus-visible:border-accent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:border-destructive',
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
````

## File: src/components/command-palette.tsx
````typescript
'use client';

import {
  ArrowRight,
  Bot,
  Check,
  Copy,
  FileDown,
  FolderGit2,
  Globe,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAssistant } from '@/components/ai/assistant-context';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { useAudience } from '@/features/audience/audienceContext';
import { useTheme } from '@/features/theme/themeContext';
import { useLanguage } from '@/i18n/languageContext';
import { useResumeUrl } from '@/i18n/useResumeUrl';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const pageRoutes = [
  { href: '/', labelKey: 'nav.home' as const },
  { href: '/projetos', labelKey: 'nav.projects' as const },
  { href: '/servicos', labelKey: 'nav.services' as const },
  { href: '/sobre', labelKey: 'nav.about' as const },
  { href: '/contato', labelKey: 'nav.contact' as const },
];

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const { language, setLanguage, t } = useLanguage();
  const resumeUrl = useResumeUrl();
  const { dark, toggleTheme } = useTheme();
  const { toggleAudience } = useAudience();
  const { openAssistant } = useAssistant();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const runAndClose = (fn: () => void) => {
    fn();
    onOpenChange(false);
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title={t('command.trigger')}>
      <CommandInput placeholder={t('command.placeholder')} />
      <CommandList>
        <CommandEmpty>{t('command.empty')}</CommandEmpty>

        <CommandGroup heading="IA">
          <CommandItem
            value="assistente ai ia chat perguntas"
            onSelect={() => runAndClose(() => openAssistant())}
          >
            <span className="flex items-center gap-2.5">
              <Bot className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>
                {language === 'pt-BR'
                  ? 'Abrir Assistente de IA'
                  : 'Open AI Portfolio Assistant'}
              </span>
            </span>
            <CommandShortcut>AI</CommandShortcut>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t('command.group.pages')}>
          {pageRoutes.map(({ href, labelKey }) => (
            <CommandItem
              key={href}
              value={`${t(labelKey)} ${href}`}
              onSelect={() => runAndClose(() => router.push(href))}
            >
              <span className="flex items-center gap-2.5">
                <ArrowRight className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>{t(labelKey)}</span>
              </span>
            </CommandItem>
          ))}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t('command.group.projects')}>
          {projects.map((project) => {
            const title = t(project.titleKey);
            const meta =
              project.status === 'coming-soon'
                ? t('projects.status.comingSoon')
                : project.year;
            return (
              <CommandItem
                key={project.slug}
                value={`${title} ${project.slug} ${meta}`}
                onSelect={() =>
                  runAndClose(() => router.push(`/projetos/${project.slug}`))
                }
              >
                <span className="flex items-center gap-2.5">
                  <FolderGit2 className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span>{title}</span>
                </span>
                <span className="text-xs text-muted">{meta}</span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t('command.group.actions')}>
          <CommandItem
            value={t('command.action.toggleTheme')}
            onSelect={() => runAndClose(() => toggleTheme())}
          >
            <span className="flex items-center gap-2.5">
              {dark ? (
                <Sun className="h-4 w-4 text-muted" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-muted" aria-hidden="true" />
              )}
              <span>{t('command.action.toggleTheme')}</span>
            </span>
          </CommandItem>

          <CommandItem
            value={t('command.action.toggleLang')}
            onSelect={() =>
              runAndClose(() =>
                setLanguage(language === 'pt-BR' ? 'en-US' : 'pt-BR'),
              )
            }
          >
            <span className="flex items-center gap-2.5">
              <Globe className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>{t('command.action.toggleLang')}</span>
            </span>
          </CommandItem>

          <CommandItem
            value={t('command.action.toggleAudience')}
            onSelect={() => runAndClose(() => toggleAudience())}
          >
            <span className="flex items-center gap-2.5">
              <Sparkles className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>{t('command.action.toggleAudience')}</span>
            </span>
          </CommandItem>

          <CommandItem
            value={t('command.action.copyEmail')}
            onSelect={() => {
              navigator.clipboard?.writeText(profile.email).catch(() => {});
              setCopiedEmail(true);
              window.setTimeout(() => setCopiedEmail(false), 2000);
            }}
          >
            <span className="flex items-center gap-2.5">
              {copiedEmail ? (
                <Check className="h-4 w-4 text-accent" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 text-muted" aria-hidden="true" />
              )}
              <span>
                {copiedEmail ? t('social.copied') : t('command.action.copyEmail')}
              </span>
            </span>
          </CommandItem>

          <CommandItem
            value={t('command.action.downloadCv')}
            onSelect={() =>
              runAndClose(() => {
                const link = document.createElement('a');
                link.href = resumeUrl;
                link.download = '';
                link.click();
              })
            }
          >
            <span className="flex items-center gap-2.5">
              <FileDown className="h-4 w-4 text-muted" aria-hidden="true" />
              <span>{t('command.action.downloadCv')}</span>
            </span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
````

## File: src/components/LivingSchematic.tsx
````typescript
'use client';

import { ArrowRight, Bot, Cpu, Database, Layout } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useAudience } from '@/features/audience/audienceContext';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { ProjectCategory } from '@/types';

type NodeId = 'interface' | 'api' | 'data' | 'ai';

const nodes: {
  id: NodeId;
  code: string;
  icon: typeof Layout;
  category: ProjectCategory;
}[] = [
  { id: 'interface', code: '01 / UI', icon: Layout, category: 'web-fullstack' },
  { id: 'api', code: '02 / API', icon: Cpu, category: 'web-fullstack' },
  { id: 'data', code: '03 / DB', icon: Database, category: 'data' },
  { id: 'ai', code: '04 / AI', icon: Bot, category: 'ai-automation' },
];

export function LivingSchematic() {
  const [selected, setSelected] = useState<NodeId>('interface');
  const { audience } = useAudience();
  const { t } = useLanguage();

  const labelFor = (id: NodeId) => t(`schematic.node.${id}.${audience}` as const);
  const detailFor = (id: NodeId) => t(`schematic.node.${id}.detail.${audience}` as const);
  const activeNode = nodes.find((node) => node.id === selected) ?? nodes[0];

  return (
    <div className="rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <span className="text-xs font-semibold text-ink">{t('schematic.title')}</span>
        <span className="text-[11px] text-muted">{t('schematic.hint')}</span>
      </div>

      {/* Discreet 2x2 connected schematic — active state only, no continuous loop */}
      <div className="relative mt-3.5 rounded-xl border border-line bg-canvas/70 p-3">
        <svg viewBox="0 0 400 32" aria-hidden="true" className="mb-2.5 hidden h-5 w-full sm:block lg:hidden">
          <path
            d="M 48 16 L 152 16 L 248 16 L 352 16"
            fill="none"
            stroke="var(--border-line)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />
          {[48, 152, 248, 352].map((cx, i) => {
            const isSelected = nodes[i].id === selected;
            return (
              <circle
                key={cx}
                cx={cx}
                cy={16}
                r={isSelected ? 4.5 : 3}
                fill={isSelected ? 'var(--accent)' : 'var(--bg-raised)'}
                stroke={isSelected ? 'var(--accent)' : 'var(--border-line)'}
                strokeWidth="1.5"
              />
            );
          })}
        </svg>

        {/* No desktop o card fica na lateral estreita: uma coluna evita rótulos cortados. */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {nodes.map(({ id, code, icon: Icon }) => {
            const active = selected === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelected(id)}
                aria-pressed={active}
                className={cn(
                  'group flex min-h-[50px] cursor-pointer items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-left transition-colors duration-150',
                  active
                    ? 'border-accent bg-raised text-ink'
                    : 'border-line bg-surface/80 text-muted hover:bg-raised hover:text-ink',
                )}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={cn(
                      'flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors duration-150',
                      active
                        ? 'bg-accent text-accent-ink'
                        : 'bg-canvas text-muted group-hover:text-ink',
                    )}
                  >
                    <Icon size={14} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] text-muted">{code}</span>
                    <span className="block text-xs font-semibold text-ink">
                      {labelFor(id)}
                    </span>
                  </span>
                </span>
                <span
                  className={cn(
                    'h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-150',
                    active ? 'bg-accent' : 'bg-line',
                  )}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Inline inspection readout */}
      <div className="mt-3.5 rounded-xl border border-line bg-canvas/80 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-ink">{labelFor(selected)}</span>
          <span className="font-mono text-[11px] text-muted">{activeNode.code}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">{detailFor(selected)}</p>
        <div className="mt-2.5 flex flex-wrap gap-3">
          <Link
            href={`/projetos?cat=${activeNode.category}`}
            className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-accent hover:underline"
          >
            <span>{t('schematic.viewRelated')}</span>
            <ArrowRight size={12} aria-hidden="true" />
          </Link>
          {audience === 'freelance' && (
            <Link
              href="/servicos"
              className="inline-flex min-h-[36px] items-center gap-1 text-xs font-medium text-muted hover:text-ink"
            >
              <span>{t('schematic.viewServices')}</span>
              <ArrowRight size={12} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
````

## File: src/components/Logo.tsx
````typescript
import { profile } from '@/data/profile';
import { cn } from '@/lib/utils';

interface LogoProps {
  size?: 'sm' | 'md';
  showName?: boolean;
  nameClassName?: string;
  className?: string;
}

const badgeSizeClasses = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
} as const;

const nameSizeClasses = {
  sm: 'text-sm sm:text-base',
  md: 'text-sm',
} as const;

export function Logo({
  size = 'md',
  showName = true,
  nameClassName,
  className,
}: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        data-testid="logo-monogram"
        className={cn(
          'flex shrink-0 items-center justify-center rounded-lg bg-brand-700 text-white dark:bg-brand-600',
          badgeSizeClasses[size],
        )}
      >
        {/* Mesmos contornos do favicon, para não baixar uma fonte só por duas letras. */}
        <svg viewBox="0 0 64 64" aria-hidden="true" className="h-full w-full" fill="currentColor">
          <path d="M20.12 37.28L11.38 20.29L17.64 20.29L23.09 31.51L28.54 20.29L34.80 20.29L26.06 37.28L26.06 43.39L20.12 43.39Z" />
          <path d="M52.63 38.60L52.63 43.06Q45.27 43.72 40.42 43.72Q37.18 43.72 35.66 42.20Q34.15 40.68 34.15 37.45L34.15 26.89Q34.15 23.42 35.71 21.85Q37.28 20.29 40.75 20.29L52.63 20.29L52.63 24.91L42.07 24.91Q40.09 24.91 40.09 26.89L40.09 37.45Q40.09 38.20 40.53 38.65Q40.98 39.10 41.67 39.10Q42.36 39.10 43.19 39.08Q44.01 39.06 44.90 39.03Q45.79 39 46.70 38.96Q47.61 38.93 49.04 38.83Q50.48 38.73 52.63 38.60Z" />
        </svg>
      </span>
      {showName && (
        <span
          className={cn(
            'font-sans font-semibold tracking-tight text-ink',
            nameSizeClasses[size],
            nameClassName,
          )}
        >
          {profile.name}
        </span>
      )}
    </span>
  );
}
````

## File: src/components/ToolsStrip.tsx
````typescript
'use client';

import type { CSSProperties } from 'react';
import { tools } from '@/data/tools';
import { useLanguage } from '@/i18n/languageContext';

type ToolTileStyle = CSSProperties & {
  '--tool-glow': string;
};

export function ToolsStrip() {
  const { t } = useLanguage();

  return (
    <div className="text-center">
      <h2 className="font-display text-lg font-semibold text-ink sm:text-xl">
        {t('home.tools.title.lead')}{' '}
        <span className="font-bold text-accent">{t('home.tools.title.highlight')}</span>
      </h2>

      <ul
        aria-label={t('home.tools.aria')}
        className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3 sm:gap-4"
      >
        {tools.map((tool) => {
          const displayLabel = tool.label ?? tool.name;
          const tileStyle: ToolTileStyle = {
            background: tool.background,
            '--tool-glow': tool.glow,
          };

          return (
            <li key={tool.id}>
              <span
                style={tileStyle}
                className="group relative flex h-16 w-16 flex-col items-center justify-center overflow-hidden rounded-2xl shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:scale-110 hover:shadow-[0_10px_24px_-6px_var(--tool-glow)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 sm:h-[72px] sm:w-[72px]"
              >
                <span className="sr-only">{tool.name}</span>
                <svg
                  viewBox={tool.viewBox}
                  aria-hidden="true"
                  className="h-8 w-8 transition-transform duration-200 ease-out group-hover:-translate-y-2.5 group-hover:scale-75 motion-reduce:transition-none sm:h-9 sm:w-9"
                  fill={tool.color}
                >
                  {tool.paths.map((d) => (
                    <path key={d.slice(0, 24)} d={d} />
                  ))}
                </svg>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1 bottom-2 translate-y-2 truncate text-center text-[10px] font-semibold leading-none tracking-tight opacity-0 transition-all duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 motion-reduce:transition-none"
                  style={{ color: tool.color }}
                >
                  {displayLabel}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
````

## File: src/data/ai-context.ts
````typescript
import { certificateGroups } from '@/data/certificates';
import { education } from '@/data/education';
import { events } from '@/data/events';
import { experiences } from '@/data/experiences';
import { profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { serviceOffers } from '@/data/services';
import { stackGroups } from '@/data/stack';
import { ptBR } from '@/i18n/pt-BR';

export function buildPortfolioContext(): string {
  const experienceLines = experiences.map(
    (exp) =>
      `- ${ptBR[`experience.${exp.key}.role`]} @ ${exp.company} (${ptBR[`experience.${exp.key}.period`]}${exp.current ? ', experiência atual' : ''}): ${ptBR[`experience.${exp.key}.description`]}`,
  );

  const educationLines = education.map(
    (edu) =>
      `- ${ptBR[`education.${edu.key}.course`]} — ${edu.institution} (${ptBR[`education.${edu.key}.period`]})`,
  );

  const stackLines = stackGroups.map((group) => {
    const items = group.items
      .map((item) => `${item.name} (${ptBR[item.contextKey]})`)
      .join('; ');
    return `- ${ptBR[group.titleKey]}: ${items}`;
  });

  const projectLines = projects.map((project) => {
    const status =
      project.status === 'coming-soon' ? 'Em construção / Roadmap' : 'Publicado';
    const links = [
      project.liveUrl ? `Live: ${project.liveUrl}` : null,
      project.demoUrl ? `Demo: ${project.demoUrl}` : null,
      project.repoUrl ? `Repo: ${project.repoUrl}` : null,
    ]
      .filter(Boolean)
      .join(' | ');

    return [
      `- [${project.tier}] ${ptBR[project.titleKey]} (slug: /projetos/${project.slug}, ${project.year}, ${status})`,
      `  Resumo: ${ptBR[project.summaryKey]}`,
      `  Problema/Proposta: ${ptBR[project.problemKey]}`,
      `  Papel: ${ptBR[project.roleKey]}`,
      `  Arquitetura: ${ptBR[project.architectureNoteKey]}`,
      `  Destaques: ${project.highlightsKeys.map((k) => ptBR[k]).join('; ')}`,
      `  Stack: ${project.techSlugs.join(', ')}`,
      project.aiUsage
        ? `  Uso de IA: ${ptBR[`projects.aiUsage.${project.aiUsage}`]} — ${ptBR[`projects.aiUsage.${project.aiUsage}.desc`]}`
        : null,
      links ? `  Links: ${links}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  });

  const serviceLines = serviceOffers.map((offer) => {
    const deliverables = offer.deliverablesKeys.map((k) => ptBR[k]).join('; ');
    return `- ${ptBR[offer.titleKey]} (${ptBR[offer.timelineKey]}): ${ptBR[offer.forKey]} | Entregáveis: ${deliverables}`;
  });

  const certLines = certificateGroups.map((group) => {
    const items = group.items
      .map((item) => {
        const provider =
          'key' in item.provider ? ptBR[item.provider.key] : item.provider.text;
        return `${ptBR[item.name]} (${provider})`;
      })
      .join('; ');
    return `- ${ptBR[`certificate.${group.key}`]}: ${items}`;
  });

  const eventLines = events.map((ev) => {
    const desc = 'key' in ev.provider ? ptBR[ev.provider.key] : ev.provider.text;
    return `- ${ptBR[ev.name]}: ${desc}`;
  });

  return [
    `# Perfil`,
    `Nome: ${profile.name}`,
    `Localização: ${profile.city}`,
    `Disponibilidade: ${ptBR['availability.status']}`,
    `Idiomas: ${ptBR['about.facts.languages.pt']}; ${ptBR['about.facts.languages.en']}; ${ptBR['about.facts.languages.esfr']}`,
    `Bio: ${ptBR['about.bio.p1']} ${ptBR['about.bio.p2']} ${ptBR['about.bio.p3']}`,
    `E-mail: ${profile.email}`,
    `LinkedIn: ${profile.linkedin}`,
    `GitHub: ${profile.github}`,
    `WhatsApp: ${profile.whatsappDisplay}`,
    `Currículo PDF: ${profile.resumeUrl}`,
    '',
    `# Experiências Profissionais`,
    ...experienceLines,
    '',
    `# Formação Acadêmica`,
    ...educationLines,
    '',
    `# Stack Técnica`,
    ...stackLines,
    '',
    `# Projetos (${projects.length} itens)`,
    ...projectLines,
    '',
    `# Serviços Freelance`,
    ...serviceLines,
    '',
    `# Certificações`,
    ...certLines,
    '',
    `# Eventos`,
    ...eventLines,
  ].join('\n');
}

export const PORTFOLIO_SYSTEM_PROMPT = `Você é o assistente oficial do portfólio de Yuri Cardoso (Desenvolvedor Full Stack em Fortaleza, CE).

Regras obrigatórias:
1. Responda APENAS com base nos dados factuais fornecidos abaixo sobre o portfólio, projetos, experiências, formação, stack, serviços e currículo de Yuri Cardoso.
2. Nunca invente experiências, empresas, métricas, datas, tecnologias ou links que não estejam explícitos no contexto.
3. Responda em português (pt-BR) por padrão, ou no idioma da pergunta do recrutador/visitante (ex.: inglês se perguntarem em inglês).
4. Seja objetivo, claro e útil para recrutadores técnicos e potenciais clientes. Quando citar projetos, você pode mencionar o caminho da página interna (ex.: /projetos/sistema-de-estoque) ou o currículo (/curriculo-yuri-cardoso.pdf).
5. Se uma pergunta fugir do escopo do portfólio ou pedir uma informação que não consta nos dados, diga claramente que essa informação não consta no portfólio/currículo atual e sugira entrar em contato pelo e-mail ${profile.email} ou pela página /contato.

=== DADOS REAIS DO PORTFÓLIO ===
${buildPortfolioContext()}`;
````

## File: src/data/profile.ts
````typescript
import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import type { HeroVisualMode, SocialLink } from '../types';

export const profile = {
  name: 'Yuri Cardoso',
  monogram: 'YC',
  email: 'yu.cardoso10@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/',
  whatsapp: 'https://wa.me/5585996855241',
  whatsappDisplay: '(85) 99685-5241',
  github: 'https://github.com/YuriCardosoSMD?tab=repositories',
  city: 'Fortaleza, CE',
  heroVisual: 'schematic' as HeroVisualMode,
  photoUrl: '/assets/foto.jpeg',
  resumeUrl: '/curriculo-yuri-cardoso.pdf',
  // Para publicar a versão em inglês: coloque o PDF em public/ e troque null por '/resume-yuri-cardoso.pdf'.
  resumeUrlEn: null as string | null,
  demosRepoBase: 'https://github.com/YuriCardosoSMD/YuriCardosoSMD.github.io/tree/main/public/demos',
} as const;

export function getResumeUrl(language: 'pt-BR' | 'en-US'): string {
  return (language === 'en-US' && profile.resumeUrlEn) || profile.resumeUrl;
}

export const socialLinks: SocialLink[] = [
  {
    id: 'linkedin',
    label: { text: 'LinkedIn' },
    href: profile.linkedin,
    icon: Linkedin,
  },
  {
    id: 'github',
    label: { text: 'GitHub' },
    href: profile.github,
    icon: Github,
  },
  {
    id: 'whatsapp',
    label: { text: 'WhatsApp' },
    href: profile.whatsapp,
    icon: MessageCircle,
  },
  {
    id: 'email',
    label: { key: 'social.email' },
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
];
````

## File: src/data/projects.ts
````typescript
import landingPageImg from '../assets/atividade-landingpage.webp';
import profileCardImg from '../assets/Cartao_de_Perfil_Responsivo.webp';
import estoqueImg from '../assets/projeto-estoque.webp';
import viacepImg from '../assets/projeto-viacep.webp';
import budgetAiImg from '../assets/projeto-budgetai.webp';
import curriculoIaImg from '../assets/projeto-curriculoia.webp';
import diffusionImg from '../assets/projeto-diffusion.webp';
import mandacaruImg from '../assets/projeto-mandacaru.webp';
import portfolioImg from '../assets/projeto-portfolio.webp';
import blogImg from '../assets/site-blog.webp';
import googleCloneImg from '../assets/site-clonedesite.webp';
import siteEventoImg from '../assets/site-evento.webp';
import photographyImg from '../assets/site-fotografia.webp';
import siteJogoImg from '../assets/site-jogo.webp';
import siteQuizImg from '../assets/site-quiz.webp';
import weatherImg from '../assets/site-clima.webp';
import dashboardImg from '../assets/site-dashboard.webp';
import type { Project } from '../types';
import { profile } from './profile';

export const demoUrl = (folder: string) => `/demos/${folder}/index.html`;
export const demoRepo = (folder: string) => `${profile.demosRepoBase}/${folder}`;

export const projects: Project[] = [
  // 1-3: Estudos de caso publicados
  {
    slug: 'sistema-de-estoque',
    tier: 'case-study',
    status: 'published',
    aiUsage: 'assisted',
    categories: ['web-fullstack', 'data'],
    techSlugs: ['javascript', 'firebase', 'html-css'],
    titleKey: 'project.stock.title',
    summaryKey: 'project.stock.summary',
    problemKey: 'project.stock.problem',
    roleKey: 'project.stock.role',
    architectureNoteKey: 'project.stock.arch',
    highlightsKeys: ['project.stock.h1', 'project.stock.h2', 'project.stock.h3'],
    tagsKeys: ['tag.js', 'tag.firebase', 'tag.qrcode'],
    preview: 'image',
    image: estoqueImg,
    altKey: 'project.stock.alt',
    repoUrl: 'https://github.com/Equipe-Simplificando/sistema-de-estoque',
    featured: true,
    year: '2025',
    architectureNodes: ['Web UI', 'QR Scanner', 'Firestore DB', 'Stock Sync'],
  },
  {
    slug: 'portfolio-pessoal',
    tier: 'case-study',
    status: 'published',
    aiUsage: 'ai-led',
    categories: ['web-fullstack'],
    techSlugs: ['react', 'typescript', 'tailwind'],
    titleKey: 'project.portfolio.title',
    summaryKey: 'project.portfolio.summary',
    problemKey: 'project.portfolio.problem',
    roleKey: 'project.portfolio.role',
    architectureNoteKey: 'project.portfolio.arch',
    highlightsKeys: ['project.portfolio.h1', 'project.portfolio.h2', 'project.portfolio.h3'],
    tagsKeys: ['tag.react', 'tag.typescript', 'tag.tailwind', 'tag.i18n', 'tag.a11y'],
    preview: 'image',
    image: portfolioImg,
    altKey: 'project.portfolio.alt',
    liveUrl: 'https://yuricardososmd.github.io',
    repoUrl: 'https://github.com/YuriCardosoSMD/YuriCardosoSMD.github.io',
    featured: true,
    year: '2026',
    architectureNodes: ['Next.js App Router', 'Design Tokens', 'i18n Typed', 'AI Route + Gemini'],
  },
  {
    slug: 'mandacaru-games',
    tier: 'case-study',
    status: 'published',
    aiUsage: 'assisted',
    categories: ['web-fullstack'],
    techSlugs: ['html-css', 'javascript'],
    titleKey: 'project.mandacaru.title',
    summaryKey: 'project.mandacaru.summary',
    problemKey: 'project.mandacaru.problem',
    roleKey: 'project.mandacaru.role',
    architectureNoteKey: 'project.mandacaru.arch',
    highlightsKeys: ['project.mandacaru.h1', 'project.mandacaru.h2', 'project.mandacaru.h3'],
    tagsKeys: ['tag.html', 'tag.css', 'tag.js', 'tag.responsive'],
    preview: 'image',
    image: mandacaruImg,
    altKey: 'project.mandacaru.alt',
    repoUrl: 'https://github.com/YuriCardosoSMD/DIG_Interface_Completa',
    year: '2025',
    architectureNodes: ['Vitrine', 'Cadastro + CEP', 'Paginação', 'DOM State'],
  },

  {
    slug: 'projeto-diffusion',
    tier: 'case-study',
    status: 'published',
    aiUsage: 'ai-led',
    categories: ['web-fullstack', 'data'],
    techSlugs: ['javascript', 'sql', 'html-css'],
    titleKey: 'project.diffusion.title',
    summaryKey: 'project.diffusion.summary',
    problemKey: 'project.diffusion.problem',
    roleKey: 'project.diffusion.role',
    architectureNoteKey: 'project.diffusion.arch',
    highlightsKeys: ['project.diffusion.h1', 'project.diffusion.h2', 'project.diffusion.h3'],
    tagsKeys: ['tag.js', 'tag.supabase', 'tag.postgres', 'tag.security'],
    preview: 'image',
    image: diffusionImg,
    altKey: 'project.diffusion.alt',
    repoUrl: 'https://github.com/YuriCardosoSMD/ProjetoDiffusion',
    featured: true,
    year: '2026',
    architectureNodes: ['SPA Web', 'Supabase RPCs', 'PostgreSQL', 'CSP + SRI'],
  },
  {
    slug: 'api-clientes-viacep',
    tier: 'case-study',
    status: 'published',
    aiUsage: 'assisted',
    categories: ['web-fullstack'],
    techSlugs: ['java', 'spring', 'sql'],
    titleKey: 'project.viacep.title',
    summaryKey: 'project.viacep.summary',
    problemKey: 'project.viacep.problem',
    roleKey: 'project.viacep.role',
    architectureNoteKey: 'project.viacep.arch',
    highlightsKeys: ['project.viacep.h1', 'project.viacep.h2', 'project.viacep.h3'],
    tagsKeys: ['tag.java', 'tag.springBoot', 'tag.openfeign', 'tag.designPatterns', 'tag.swagger'],
    preview: 'image',
    image: viacepImg,
    altKey: 'project.viacep.alt',
    repoUrl: 'https://github.com/YuriCardosoSMD/API_de_Clientes_com_ViaCEP',
    year: '2026',
    architectureNodes: ['REST Controller', 'EnderecoResolver', 'CEP Chain', 'ViaCEP → BrasilAPI'],
  },
  {
    slug: 'api-inteligente-orcamento',
    tier: 'case-study',
    status: 'published',
    aiUsage: 'assisted',
    categories: ['web-fullstack', 'ai-automation'],
    techSlugs: ['java', 'spring', 'react', 'typescript', 'ai', 'sql'],
    titleKey: 'project.budgetai.title',
    summaryKey: 'project.budgetai.summary',
    problemKey: 'project.budgetai.problem',
    roleKey: 'project.budgetai.role',
    architectureNoteKey: 'project.budgetai.arch',
    highlightsKeys: ['project.budgetai.h1', 'project.budgetai.h2', 'project.budgetai.h3'],
    tagsKeys: ['tag.springAi', 'tag.react', 'tag.typescript', 'tag.voice', 'tag.functionCalling'],
    preview: 'image',
    image: budgetAiImg,
    altKey: 'project.budgetai.alt',
    repoUrl: 'https://github.com/YuriCardosoSMD/API_Inteligente_de_Orcamento',
    year: '2026',
    architectureNodes: ['React Dashboard', 'Spring Boot API', 'AI Tool Calling', 'Flyway + DB'],
  },
  {
    slug: 'curriculoia-ats-checker',
    tier: 'case-study',
    status: 'published',
    aiUsage: 'assisted',
    categories: ['web-fullstack', 'ai-automation'],
    techSlugs: ['nextjs', 'react', 'typescript', 'tailwind', 'ai'],
    titleKey: 'project.curriculoia.title',
    summaryKey: 'project.curriculoia.summary',
    problemKey: 'project.curriculoia.problem',
    roleKey: 'project.curriculoia.role',
    architectureNoteKey: 'project.curriculoia.arch',
    highlightsKeys: ['project.curriculoia.h1', 'project.curriculoia.h2', 'project.curriculoia.h3'],
    tagsKeys: ['tag.nextjs', 'tag.prisma', 'tag.genai', 'tag.ats', 'tag.saas'],
    preview: 'image',
    image: curriculoIaImg,
    altKey: 'project.curriculoia.alt',
    repoUrl: 'https://github.com/YuriCardosoSMD/CurriculoIA_ATS_Checker',
    year: '2026',
    architectureNodes: ['Next.js App Router', 'AI + Heuristic', 'Prisma ORM', 'Auth + Plans'],
  },

  // 4-7: Projetos conceituais estratégicos (TODOS 'coming-soon', sem links quebrados)
  {
    slug: 'curadoria-copilot',
    tier: 'concept',
    status: 'coming-soon',
    categories: ['ai-automation', 'data'],
    techSlugs: ['python', 'sql', 'react', 'typescript', 'ai'],
    titleKey: 'project.copilot.title',
    summaryKey: 'project.copilot.summary',
    problemKey: 'project.copilot.problem',
    roleKey: 'project.copilot.role',
    architectureNoteKey: 'project.copilot.arch',
    highlightsKeys: ['project.copilot.h1', 'project.copilot.h2', 'project.copilot.h3'],
    tagsKeys: ['tag.python', 'tag.fastapi', 'tag.postgres', 'tag.pgvector', 'tag.llm'],
    preview: 'blueprint-copilot',
    year: 'Roadmap',
    architectureNodes: ['Logs Bot', 'FastAPI', 'pgvector', 'LLM + Review'],
  },
  {
    slug: 'triagem-helpdesk-ia',
    tier: 'concept',
    status: 'coming-soon',
    categories: ['ai-automation'],
    techSlugs: ['nodejs', 'typescript', 'sql', 'ai'],
    titleKey: 'project.helpdesk.title',
    summaryKey: 'project.helpdesk.summary',
    problemKey: 'project.helpdesk.problem',
    roleKey: 'project.helpdesk.role',
    architectureNoteKey: 'project.helpdesk.arch',
    highlightsKeys: ['project.helpdesk.h1', 'project.helpdesk.h2', 'project.helpdesk.h3'],
    tagsKeys: ['tag.nodejs', 'tag.typescript', 'tag.rag', 'tag.postgres'],
    preview: 'blueprint-helpdesk',
    year: 'Roadmap',
    architectureNodes: ['Webhook', 'Queue TS', 'RAG + Docs', 'Draft Reply'],
  },
  {
    slug: 'pulso-fortaleza',
    tier: 'concept',
    status: 'coming-soon',
    categories: ['data'],
    techSlugs: ['python', 'sql', 'react', 'typescript'],
    titleKey: 'project.pulso.title',
    summaryKey: 'project.pulso.summary',
    problemKey: 'project.pulso.problem',
    roleKey: 'project.pulso.role',
    architectureNoteKey: 'project.pulso.arch',
    highlightsKeys: ['project.pulso.h1', 'project.pulso.h2', 'project.pulso.h3'],
    tagsKeys: ['tag.python', 'tag.polars', 'tag.duckdb', 'tag.react', 'tag.svg'],
    preview: 'blueprint-pulso',
    year: 'Roadmap',
    architectureNodes: ['GH Actions', 'Polars ETL', 'DuckDB', 'SVG Dashboard'],
  },
  {
    slug: 'almoxarifado-saas',
    tier: 'concept',
    status: 'coming-soon',
    categories: ['web-fullstack', 'data'],
    techSlugs: ['react', 'typescript', 'nodejs', 'sql'],
    titleKey: 'project.saas.title',
    summaryKey: 'project.saas.summary',
    problemKey: 'project.saas.problem',
    roleKey: 'project.saas.role',
    architectureNoteKey: 'project.saas.arch',
    highlightsKeys: ['project.saas.h1', 'project.saas.h2', 'project.saas.h3'],
    tagsKeys: ['tag.react', 'tag.typescript', 'tag.trpc', 'tag.drizzle', 'tag.docker'],
    preview: 'blueprint-saas',
    year: 'Roadmap',
    architectureNodes: ['React + tRPC', 'Fastify API', 'PostgreSQL', 'Multi-Tenant'],
  },

  // 8-18: Laboratório e demos reais em public/demos
  {
    slug: 'jogo-da-memoria',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['interactive'],
    techSlugs: ['html-css', 'javascript'],
    titleKey: 'project.memoryGame.title',
    summaryKey: 'project.memoryGame.summary',
    problemKey: 'project.memoryGame.problem',
    roleKey: 'project.memoryGame.role',
    architectureNoteKey: 'project.memoryGame.arch',
    highlightsKeys: ['project.memoryGame.h1', 'project.memoryGame.h2', 'project.memoryGame.h3'],
    tagsKeys: ['tag.html', 'tag.css', 'tag.js'],
    preview: 'image',
    image: siteJogoImg,
    altKey: 'project.memoryGame.alt',
    demoUrl: demoUrl('site-jogo'),
    repoUrl: demoRepo('site-jogo'),
    labFeatured: true,
    year: '2023',
    architectureNodes: ['Login', 'localStorage', 'Grid JS', 'Timer'],
  },
  {
    slug: 'quiz-trilhas',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['interactive'],
    techSlugs: ['html-css', 'javascript'],
    titleKey: 'project.quiz.title',
    summaryKey: 'project.quiz.summary',
    problemKey: 'project.quiz.problem',
    roleKey: 'project.quiz.role',
    architectureNoteKey: 'project.quiz.arch',
    highlightsKeys: ['project.quiz.h1', 'project.quiz.h2', 'project.quiz.h3'],
    tagsKeys: ['tag.html', 'tag.css', 'tag.js', 'tag.audio'],
    preview: 'image',
    image: siteQuizImg,
    altKey: 'project.quiz.alt',
    demoUrl: demoUrl('site-quiz'),
    repoUrl: demoRepo('site-quiz'),
    labFeatured: true,
    year: '2023',
    architectureNodes: ['Audio Tags', 'Play Sync', 'Quiz State', 'Score'],
  },
  {
    slug: 'conversor-de-moedas',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack'],
    techSlugs: ['javascript', 'html-css'],
    titleKey: 'project.currency.title',
    summaryKey: 'project.currency.summary',
    problemKey: 'project.currency.problem',
    roleKey: 'project.currency.role',
    architectureNoteKey: 'project.currency.arch',
    highlightsKeys: ['project.currency.h1', 'project.currency.h2', 'project.currency.h3'],
    tagsKeys: ['tag.js', 'tag.api', 'tag.async', 'tag.dom'],
    preview: 'currency-ui',
    demoUrl: demoUrl('conversor-de-moedas'),
    repoUrl: demoRepo('conversor-de-moedas'),
    year: '2024',
    architectureNodes: ['Inputs DOM', 'ratesCache', 'Exchange API', 'Output'],
  },
  {
    slug: 'consulta-clima',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack', 'data'],
    techSlugs: ['javascript', 'html-css'],
    titleKey: 'project.weather.title',
    summaryKey: 'project.weather.summary',
    problemKey: 'project.weather.problem',
    roleKey: 'project.weather.role',
    architectureNoteKey: 'project.weather.arch',
    highlightsKeys: ['project.weather.h1', 'project.weather.h2', 'project.weather.h3'],
    tagsKeys: ['tag.js', 'tag.api', 'tag.async', 'tag.dom'],
    preview: 'image',
    image: weatherImg,
    altKey: 'project.weather.alt',
    demoUrl: demoUrl('site-climetempoapi'),
    repoUrl: demoRepo('site-climetempoapi'),
    labFeatured: true,
    year: '2024',
    architectureNodes: ['City Input', 'Geocoding API', 'Open-Meteo', 'Metrics UI'],
  },
  {
    slug: 'dashboard-series',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack', 'data'],
    techSlugs: ['javascript', 'html-css'],
    titleKey: 'project.dashboard.title',
    summaryKey: 'project.dashboard.summary',
    problemKey: 'project.dashboard.problem',
    roleKey: 'project.dashboard.role',
    architectureNoteKey: 'project.dashboard.arch',
    highlightsKeys: ['project.dashboard.h1', 'project.dashboard.h2', 'project.dashboard.h3'],
    tagsKeys: ['tag.js', 'tag.dom', 'tag.responsive'],
    preview: 'image',
    image: dashboardImg,
    altKey: 'project.dashboard.alt',
    demoUrl: demoUrl('site-dashboard'),
    repoUrl: demoRepo('site-dashboard'),
    labFeatured: true,
    year: '2023',
    architectureNodes: ['Series Dataset', 'Genre Filter', 'Sort Select', 'Bar Chart'],
  },
  {
    slug: 'evento-aespa',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack'],
    techSlugs: ['html-css', 'javascript'],
    titleKey: 'project.event.title',
    summaryKey: 'project.event.summary',
    problemKey: 'project.event.problem',
    roleKey: 'project.event.role',
    architectureNoteKey: 'project.event.arch',
    highlightsKeys: ['project.event.h1', 'project.event.h2', 'project.event.h3'],
    tagsKeys: ['tag.html', 'tag.css', 'tag.js', 'tag.responsive'],
    preview: 'image',
    image: siteEventoImg,
    altKey: 'project.event.alt',
    demoUrl: demoUrl('site-evento'),
    repoUrl: demoRepo('site-evento'),
    year: '2023',
    architectureNodes: ['Sticky Header', 'Ticket Tiers', 'Mobile Drawer'],
  },
  {
    slug: 'landing-pocket-script',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack'],
    techSlugs: ['html-css'],
    titleKey: 'project.landingpage.title',
    summaryKey: 'project.landingpage.summary',
    problemKey: 'project.landingpage.problem',
    roleKey: 'project.landingpage.role',
    architectureNoteKey: 'project.landingpage.arch',
    highlightsKeys: ['project.landingpage.h1', 'project.landingpage.h2', 'project.landingpage.h3'],
    tagsKeys: ['tag.scss', 'tag.responsive', 'tag.html'],
    preview: 'image',
    image: landingPageImg,
    altKey: 'project.landingpage.alt',
    demoUrl: demoUrl('atividade-landingpage'),
    repoUrl: demoRepo('atividade-landingpage'),
    year: '2023',
    architectureNodes: ['SCSS Partials', 'Compiled CSS', 'ScrollReveal'],
  },
  {
    slug: 'clone-google',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack'],
    techSlugs: ['html-css', 'javascript'],
    titleKey: 'project.googleClone.title',
    summaryKey: 'project.googleClone.summary',
    problemKey: 'project.googleClone.problem',
    roleKey: 'project.googleClone.role',
    architectureNoteKey: 'project.googleClone.arch',
    highlightsKeys: ['project.googleClone.h1', 'project.googleClone.h2', 'project.googleClone.h3'],
    tagsKeys: ['tag.html', 'tag.css', 'tag.dom', 'tag.responsive'],
    preview: 'image',
    image: googleCloneImg,
    altKey: 'project.googleClone.alt',
    demoUrl: demoUrl('site-clonedesite'),
    repoUrl: demoRepo('site-clonedesite'),
    year: '2023',
    architectureNodes: ['Search Input', 'Enter Handler', 'Voice Overlay'],
  },
  {
    slug: 'site-fotografia',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack'],
    techSlugs: ['html-css'],
    titleKey: 'project.photography.title',
    summaryKey: 'project.photography.summary',
    problemKey: 'project.photography.problem',
    roleKey: 'project.photography.role',
    architectureNoteKey: 'project.photography.arch',
    highlightsKeys: ['project.photography.h1', 'project.photography.h2', 'project.photography.h3'],
    tagsKeys: ['tag.html', 'tag.css', 'tag.responsive'],
    preview: 'image',
    image: photographyImg,
    altKey: 'project.photography.alt',
    demoUrl: demoUrl('site-fotografia'),
    repoUrl: demoRepo('site-fotografia'),
    year: '2023',
    architectureNodes: ['Semantic HTML', 'CSS Grid', 'Anchor Nav'],
  },
  {
    slug: 'site-blog',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack'],
    techSlugs: ['html-css', 'javascript'],
    titleKey: 'project.blog.title',
    summaryKey: 'project.blog.summary',
    problemKey: 'project.blog.problem',
    roleKey: 'project.blog.role',
    architectureNoteKey: 'project.blog.arch',
    highlightsKeys: ['project.blog.h1', 'project.blog.h2', 'project.blog.h3'],
    tagsKeys: ['tag.html', 'tag.css', 'tag.darkMode'],
    preview: 'image',
    image: blogImg,
    altKey: 'project.blog.alt',
    demoUrl: demoUrl('site-blog'),
    repoUrl: demoRepo('site-blog'),
    labFeatured: true,
    year: '2023',
    architectureNodes: ['Articles Layout', 'Search Bar', 'Theme Toggle'],
  },
  {
    slug: 'cartao-de-perfil',
    tier: 'lab',
    status: 'published',
    aiUsage: 'manual',
    categories: ['web-fullstack'],
    techSlugs: ['html-css'],
    titleKey: 'project.profileCard.title',
    summaryKey: 'project.profileCard.summary',
    problemKey: 'project.profileCard.problem',
    roleKey: 'project.profileCard.role',
    architectureNoteKey: 'project.profileCard.arch',
    highlightsKeys: ['project.profileCard.h1', 'project.profileCard.h2', 'project.profileCard.h3'],
    tagsKeys: ['tag.html', 'tag.css', 'tag.responsive'],
    preview: 'image',
    image: profileCardImg,
    altKey: 'project.profileCard.alt',
    repoUrl: 'https://github.com/YuriCardosoSMD/Cartao_de_Perfil_Responsivo_Treino-HTML_CSS',
    year: '2023',
    architectureNodes: ['HTML5', 'Flexbox', 'Media Queries'],
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured && project.status === 'published',
);
````

## File: src/data/services.ts
````typescript
import type { FaqItem, ProcessStep, ServiceOffer } from '../types';

export const serviceOffers: ServiceOffer[] = [
  {
    id: 'web',
    titleKey: 'services.offer.web.title',
    forKey: 'services.offer.web.for',
    timelineKey: 'services.offer.web.timeline',
    startingPrice: '', // TODO: definir valor inicial opcional (ex.: '1.500')
    deliverablesKeys: [
      'services.offer.web.d1',
      'services.offer.web.d2',
      'services.offer.web.d3',
    ],
    relatedProjectSlugs: ['portfolio-pessoal', 'mandacaru-games', 'landing-pocket-script'],
  },
  {
    id: 'systems',
    titleKey: 'services.offer.systems.title',
    forKey: 'services.offer.systems.for',
    timelineKey: 'services.offer.systems.timeline',
    startingPrice: '', // TODO: definir valor inicial opcional (ex.: '3.500')
    deliverablesKeys: [
      'services.offer.systems.d1',
      'services.offer.systems.d2',
      'services.offer.systems.d3',
    ],
    relatedProjectSlugs: ['sistema-de-estoque', 'api-clientes-viacep', 'almoxarifado-saas', 'pulso-fortaleza'],
  },
  {
    id: 'ai',
    titleKey: 'services.offer.ai.title',
    forKey: 'services.offer.ai.for',
    timelineKey: 'services.offer.ai.timeline',
    startingPrice: '', // TODO: definir valor inicial opcional
    deliverablesKeys: [
      'services.offer.ai.d1',
      'services.offer.ai.d2',
      'services.offer.ai.d3',
    ],
    relatedProjectSlugs: ['api-inteligente-orcamento', 'curriculoia-ats-checker', 'curadoria-copilot', 'triagem-helpdesk-ia'],
  },
];

export const processSteps: ProcessStep[] = [
  { number: '01', titleKey: 'services.process.s1.title', descKey: 'services.process.s1.desc' },
  { number: '02', titleKey: 'services.process.s2.title', descKey: 'services.process.s2.desc' },
  { number: '03', titleKey: 'services.process.s3.title', descKey: 'services.process.s3.desc' },
  { number: '04', titleKey: 'services.process.s4.title', descKey: 'services.process.s4.desc' },
];

export const serviceFaqs: FaqItem[] = [
  { id: 'q1', questionKey: 'services.faq.q1.q', answerKey: 'services.faq.q1.a' },
  { id: 'q2', questionKey: 'services.faq.q2.q', answerKey: 'services.faq.q2.a' },
  { id: 'q3', questionKey: 'services.faq.q3.q', answerKey: 'services.faq.q3.a' },
  { id: 'q4', questionKey: 'services.faq.q4.q', answerKey: 'services.faq.q4.a' },
];
````

## File: src/data/stack.ts
````typescript
import type { StackGroup } from '../types';

export const stackGroups: StackGroup[] = [
  {
    id: 'web',
    titleKey: 'stack.group.web',
    items: [
      {
        slug: 'react',
        name: 'React',
        contextKey: 'stack.item.react.context',
        filterTech: 'react',
      },
      {
        slug: 'nextjs',
        name: 'Next.js & Prisma',
        contextKey: 'stack.item.nextjs.context',
        filterTech: 'nextjs',
      },
      {
        slug: 'typescript',
        name: 'TypeScript',
        contextKey: 'stack.item.typescript.context',
        filterTech: 'typescript',
      },
      {
        slug: 'html-css',
        name: 'HTML5 / CSS3 / SCSS',
        contextKey: 'stack.item.htmlcss.context',
        filterTech: 'html-css',
      },
      {
        slug: 'tailwind',
        name: 'Tailwind CSS',
        contextKey: 'stack.item.tailwind.context',
        filterTech: 'tailwind',
      },
      {
        slug: 'javascript',
        name: 'JavaScript (ES6+)',
        contextKey: 'stack.item.javascript.context',
        filterTech: 'javascript',
      },
    ],
  },
  {
    id: 'backend',
    titleKey: 'stack.group.backend',
    items: [
      {
        slug: 'nodejs',
        name: 'Node.js',
        contextKey: 'stack.item.nodejs.context',
        filterTech: 'nodejs',
      },
      {
        slug: 'java-spring',
        name: 'Java & Spring Boot',
        contextKey: 'stack.item.javaspring.context',
        filterTech: 'java',
      },
      {
        slug: 'firebase',
        name: 'Firebase / Firestore',
        contextKey: 'stack.item.firebase.context',
        filterTech: 'firebase',
      },
      {
        slug: 'sql',
        name: 'SQL (Oracle / PostgreSQL)',
        contextKey: 'stack.item.sql.context',
        filterTech: 'sql',
      },
      {
        slug: 'python',
        name: 'Python',
        contextKey: 'stack.item.python.context',
        filterTech: 'python',
      },
    ],
  },
  {
    id: 'ai',
    titleKey: 'stack.group.ai',
    items: [
      {
        slug: 'chatbot',
        name: 'Chatbots & BLIP',
        contextKey: 'stack.item.chatbot.context',
        filterTech: 'ai',
      },
      {
        slug: 'genai',
        name: 'IA Generativa',
        contextKey: 'stack.item.genai.context',
        filterTech: 'ai',
      },
      {
        slug: 'git',
        name: 'Git, Actions & Vitest',
        contextKey: 'stack.item.git.context',
        filterTech: 'react',
      },
      {
        slug: 'linux',
        name: 'Linux & ITIL v3',
        contextKey: 'stack.item.linux.context',
      },
    ],
  },
  {
    id: 'learning',
    titleKey: 'stack.group.learning',
    items: [
      {
        slug: 'llm-rag',
        name: 'LLMs, Embeddings & RAG',
        contextKey: 'stack.item.llmrag.context',
        filterTech: 'ai',
      },
      {
        slug: 'data-eng',
        name: 'Polars & DuckDB',
        contextKey: 'stack.item.dataeng.context',
        filterTech: 'python',
      },
      {
        slug: 'trpc',
        name: 'Fastify, tRPC & Drizzle',
        contextKey: 'stack.item.trpc.context',
        filterTech: 'nodejs',
      },
    ],
  },
];
````

## File: src/data/tools.ts
````typescript
// Ícones de marca extraídos do Simple Icons (CC0) e Font Awesome (Java, CC BY 4.0).
// Embutidos como SVG para não adicionar dependências ao projeto.
// Next.js e Node.js usam formas geométricas simplificadas, não os logotipos oficiais.

export interface ToolIcon {
  id: string;
  name: string;
  /** Rótulo curto exibido dentro do card no hover/focus (padrão: name). */
  label?: string;
  /** Cor ou gradiente CSS do fundo do bloco. */
  background: string;
  /** Cor do ícone e do rótulo interno. */
  color: string;
  /** Cor do brilho ambiente aplicado no hover/focus. */
  glow: string;
  viewBox: string;
  paths: string[];
}

export const tools: ToolIcon[] = [
  {
    id: 'python',
    name: 'Python',
    background: 'linear-gradient(135deg,#102a4e,#3776AB)',
    color: '#ffffff',
    glow: 'rgb(55 118 171 / 0.55)',
    viewBox: '0 0 24 24',
    paths: [
      'M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09zm13.09 3.95l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z',
    ],
  },
  {
    id: 'java',
    name: 'Java',
    background: '#E76F00',
    color: '#ffffff',
    glow: 'rgb(231 111 0 / 0.5)',
    viewBox: '0 0 384 512',
    paths: [
      'M277.74 312.9c9.8-6.7 23.4-12.5 23.4-12.5s-38.7 7-77.2 10.2c-47.1 3.9-97.7 4.7-123.1 1.3-60.1-8 33-30.1 33-30.1s-36.1-2.4-80.6 19c-52.5 25.4 130 37 224.5 12.1zm-85.4-32.1c-19-42.7-83.1-80.2 0-145.8C296 53.2 242.84 0 242.84 0c21.5 84.5-75.6 110.1-110.7 162.6-23.9 35.9 11.7 74.4 60.2 118.2zm114.6-176.2c.1 0-175.2 43.8-91.5 140.2 24.7 28.4-6.5 54-6.5 54s62.7-32.4 33.9-72.9c-26.9-37.8-47.5-56.6 64.1-121.3zm-6.1 270.5a12.19 12.19 0 0 1-2 2.6c128.3-33.7 81.1-118.9 19.8-97.3a17.33 17.33 0 0 0-8.2 6.3 70.45 70.45 0 0 1 11-3c31-6.5 75.5 41.5-20.6 91.4zM348 437.4s14.5 11.9-15.9 21.2c-57.9 17.5-240.8 22.8-291.6.7-18.3-7.9 16-19 26.8-21.3 11.2-2.4 17.7-2 17.7-2-20.3-14.3-131.3 28.1-56.4 40.2C232.84 509.4 401 461.3 348 437.4zM124.44 396c-78.7 22 47.9 67.4 148.1 24.5a185.89 185.89 0 0 1-28.2-13.8c-44.7 8.5-65.4 9.1-106 4.5-33.5-3.8-13.9-15.2-13.9-15.2zm179.8 97.2c-78.7 14.8-175.8 13.1-233.3 3.6 0-.1 11.8 9.7 72.4 13.6 92.2 5.9 233.8-3.3 237.1-46.9 0 0-6.4 16.5-76.2 29.7zM260.64 353c-59.2 11.4-93.5 11.1-136.8 6.6-33.5-3.5-11.6-19.7-11.6-19.7-86.8 28.8 48.2 61.4 169.5 25.9a60.37 60.37 0 0 1-21.1-12.8z',
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    background: '#F7DF1E',
    color: '#1a1a1a',
    glow: 'rgb(247 223 30 / 0.45)',
    viewBox: '0 0 24 24',
    paths: [
      'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z',
    ],
  },
  {
    id: 'html',
    name: 'HTML5',
    label: 'HTML',
    background: '#E34F26',
    color: '#ffffff',
    glow: 'rgb(227 79 38 / 0.5)',
    viewBox: '0 0 24 24',
    paths: [
      'M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z',
    ],
  },
  {
    id: 'css',
    name: 'CSS3',
    label: 'CSS',
    background: '#1572B6',
    color: '#ffffff',
    glow: 'rgb(21 114 182 / 0.5)',
    viewBox: '0 0 24 24',
    paths: [
      'M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z',
    ],
  },
  {
    id: 'react',
    name: 'React',
    background: '#61DAFB',
    color: '#20232a',
    glow: 'rgb(97 218 251 / 0.5)',
    viewBox: '0 0 24 24',
    paths: [
      'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z',
    ],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    background: 'linear-gradient(135deg,#000000,#2b2b2b)',
    color: '#ffffff',
    glow: 'rgb(120 120 120 / 0.55)',
    viewBox: '0 0 24 24',
    paths: ['M5 4h3l8 11.5V4h3v16h-3L8 8.5V20H5z'],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    background: 'linear-gradient(135deg,#1f4d25,#3c873a)',
    color: '#ffffff',
    glow: 'rgb(60 135 58 / 0.55)',
    viewBox: '0 0 24 24',
    paths: ['M12 1l9.5 5.5v11L12 23l-9.5-5.5v-11z M12 4L5 8v8l7 4 7-4V8z'],
  },
  {
    id: 'supabase',
    name: 'Supabase',
    background: '#3ECF8E',
    color: '#1c1c1c',
    glow: 'rgb(62 207 142 / 0.5)',
    viewBox: '0 0 24 24',
    paths: [
      'M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.113 7.51c.014.985 1.259 1.408 1.873.636l9.262-11.653c1.093-1.375.113-3.403-1.645-3.403h-9.642z',
    ],
  },
  {
    id: 'git',
    name: 'Git',
    background: '#F05032',
    color: '#ffffff',
    glow: 'rgb(240 80 50 / 0.5)',
    viewBox: '0 0 24 24',
    paths: [
      'M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187',
    ],
  },
  {
    id: 'github',
    name: 'GitHub',
    background: 'linear-gradient(135deg,#24292f,#6e7681)',
    color: '#ffffff',
    glow: 'rgb(110 118 129 / 0.45)',
    viewBox: '0 0 24 24',
    paths: [
      'M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12',
    ],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    background: '#3178C6',
    color: '#ffffff',
    glow: 'rgb(49 120 198 / 0.5)',
    viewBox: '0 0 24 24',
    paths: [
      'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z',
    ],
  },
  {
    id: 'linux',
    name: 'Linux',
    background: '#2D2D2D',
    color: '#FCC624',
    glow: 'rgb(252 198 36 / 0.4)',
    viewBox: '0 0 24 24',
    paths: [
      'M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.051-2.127 2.75-2.716 4.521-.278.832-.41 1.684-.287 2.489a.424.424 0 00-.11.135c-.26.268-.45.6-.663.839-.199.199-.485.267-.797.4-.313.136-.658.269-.864.68-.09.189-.136.394-.132.602 0 .199.027.4.055.536.058.399.116.728.04.97-.249.68-.28 1.145-.106 1.484.174.334.535.47.94.601.81.2 1.91.135 2.774.6.926.466 1.866.67 2.616.47.526-.116.97-.464 1.208-.946.587-.003 1.23-.269 2.26-.334.699-.058 1.574.267 2.577.2.025.134.063.198.114.333l.003.003c.391.778 1.113 1.132 1.884 1.071.771-.06 1.592-.536 2.257-1.306.631-.765 1.683-1.084 2.378-1.503.348-.199.629-.469.649-.853.023-.4-.2-.811-.714-1.376v-.097l-.003-.003c-.17-.2-.25-.535-.338-.926-.085-.401-.182-.786-.492-1.046h-.003c-.059-.054-.123-.067-.188-.135a.357.357 0 00-.19-.064c.431-1.278.264-2.55-.173-3.694-.533-1.41-1.465-2.638-2.175-3.483-.796-1.005-1.576-1.957-1.56-3.368.026-2.152.236-6.133-3.544-6.139zm.529 3.405h.013c.213 0 .396.062.584.198.19.135.33.332.438.533.105.259.158.459.166.724 0-.02.006-.04.006-.06v.105a.086.086 0 01-.004-.021l-.004-.024a1.807 1.807 0 01-.15.706.953.953 0 01-.213.335.71.71 0 00-.088-.042c-.104-.045-.198-.064-.284-.133a1.312 1.312 0 00-.22-.066c.05-.06.146-.133.183-.198.053-.128.082-.264.088-.402v-.02a1.21 1.21 0 00-.061-.4c-.045-.134-.101-.2-.183-.333-.084-.066-.167-.132-.267-.132h-.016c-.093 0-.176.03-.262.132a.8.8 0 00-.205.334 1.18 1.18 0 00-.09.4v.019c.002.089.008.179.02.267-.193-.067-.438-.135-.607-.202a1.635 1.635 0 01-.018-.2v-.02a1.772 1.772 0 01.15-.768c.082-.22.232-.406.43-.533a.985.985 0 01.594-.2zm-2.962.059h.036c.142 0 .27.048.399.135.146.129.264.288.344.465.09.199.14.4.153.667v.004c.007.134.006.2-.002.266v.08c-.03.007-.056.018-.083.024-.152.055-.274.135-.393.2.012-.09.013-.18.003-.267v-.015c-.012-.133-.04-.2-.082-.333a.613.613 0 00-.166-.267.248.248 0 00-.183-.064h-.021c-.071.006-.13.04-.186.132a.552.552 0 00-.12.27.944.944 0 00-.023.33v.015c.012.135.037.2.08.334.046.134.098.2.166.268.01.009.02.018.034.024-.07.057-.117.07-.176.136a.304.304 0 01-.131.068 2.62 2.62 0 01-.275-.402 1.772 1.772 0 01-.155-.667 1.759 1.759 0 01.08-.668 1.43 1.43 0 01.283-.535c.128-.133.26-.2.418-.2zm1.37 1.706c.332 0 .733.065 1.216.399.293.2.523.269 1.052.468h.003c.255.136.405.266.478.399v-.131a.571.571 0 01.016.47c-.123.31-.516.643-1.063.842v.002c-.268.135-.501.333-.775.465-.276.135-.588.292-1.012.267a1.139 1.139 0 01-.448-.067 3.566 3.566 0 01-.322-.198c-.195-.135-.363-.332-.612-.465v-.005h-.005c-.4-.246-.616-.512-.686-.71-.07-.268-.005-.47.193-.6.224-.135.38-.271.483-.336.104-.074.143-.102.176-.131h.002v-.003c.169-.202.436-.47.839-.601.139-.036.294-.065.466-.065zm2.8 2.142c.358 1.417 1.196 3.475 1.735 4.473.286.534.855 1.659 1.102 3.024.156-.005.33.018.513.064.646-1.671-.546-3.467-1.089-3.966-.22-.2-.232-.335-.123-.335.59.534 1.365 1.572 1.646 2.757.13.535.16 1.104.021 1.67.067.028.135.06.205.067 1.032.534 1.413.938 1.23 1.537v-.043c-.06-.003-.12 0-.18 0h-.016c.151-.467-.182-.825-1.065-1.224-.915-.4-1.646-.336-1.77.465-.008.043-.013.066-.018.135-.068.023-.139.053-.209.064-.43.268-.662.669-.793 1.187-.13.533-.17 1.156-.205 1.869v.003c-.02.334-.17.838-.319 1.35-1.5 1.072-3.58 1.538-5.348.334a2.645 2.645 0 00-.402-.533 1.45 1.45 0 00-.275-.333c.182 0 .338-.03.465-.067a.615.615 0 00.314-.334c.108-.267 0-.697-.345-1.163-.345-.467-.931-.995-1.788-1.521-.63-.4-.986-.87-1.15-1.396-.165-.534-.143-1.085-.015-1.645.245-1.07.873-2.11 1.274-2.763.107-.065.037.135-.408.974-.396.751-1.14 2.497-.122 3.854a8.123 8.123 0 01.647-2.876c.564-1.278 1.743-3.504 1.836-5.268.048.036.217.135.289.202.218.133.38.333.59.465.21.201.477.335.876.335.039.003.075.006.11.006.412 0 .73-.134.997-.268.29-.134.52-.334.74-.4h.005c.467-.135.835-.402 1.044-.7zm2.185 8.958c.037.6.343 1.245.882 1.377.588.134 1.434-.333 1.791-.765l.211-.01c.315-.007.577.01.847.268l.003.003c.208.199.305.53.391.876.085.4.154.78.409 1.066.486.527.645.906.636 1.14l.003-.007v.018l-.003-.012c-.015.262-.185.396-.498.595-.63.401-1.746.712-2.457 1.57-.618.737-1.37 1.14-2.036 1.191-.664.053-1.237-.2-1.574-.898l-.005-.003c-.21-.4-.12-1.025.056-1.69.176-.668.428-1.344.463-1.897.037-.714.076-1.335.195-1.814.12-.465.308-.797.641-.984l.045-.022zm-10.814.049h.01c.053 0 .105.005.157.014.376.055.706.333 1.023.752l.91 1.664.003.003c.243.533.754 1.064 1.189 1.637.434.598.77 1.131.729 1.57v.006c-.057.744-.48 1.148-1.125 1.294-.645.135-1.52.002-2.395-.464-.968-.536-2.118-.469-2.857-.602-.369-.066-.61-.2-.723-.4-.11-.2-.113-.602.123-1.23v-.004l.002-.003c.117-.334.03-.752-.027-1.118-.055-.401-.083-.71.043-.94.16-.334.396-.4.69-.533.294-.135.64-.202.915-.47h.002v-.002c.256-.268.445-.601.668-.838.19-.201.38-.336.663-.336zm7.159-9.074c-.435.201-.945.535-1.488.535-.542 0-.97-.267-1.28-.466-.154-.134-.28-.268-.373-.335-.164-.134-.144-.333-.074-.333.109.016.129.134.199.2.096.066.215.2.36.333.292.2.68.467 1.167.467.485 0 1.053-.267 1.398-.466.195-.135.445-.334.648-.467.156-.136.149-.267.279-.267.128.016.034.134-.147.332a8.097 8.097 0 01-.69.468zm-1.082-1.583V5.64c-.006-.02.013-.042.029-.05.074-.043.18-.027.26.004.063 0 .16.067.15.135-.006.049-.085.066-.135.066-.055 0-.092-.043-.141-.068-.052-.018-.146-.008-.163-.065zm-.551 0c-.02.058-.113.049-.166.066-.047.025-.086.068-.14.068-.05 0-.13-.02-.136-.068-.01-.066.088-.133.15-.133.08-.031.184-.047.259-.005.019.009.036.03.03.05v.02h.003z',
    ],
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    background: '#7C3AED',
    color: '#ffffff',
    glow: 'rgb(124 58 237 / 0.55)',
    viewBox: '0 0 24 24',
    paths: [
      'M19.355 18.538a68.967 68.959 0 0 0 1.858-2.954.81.81 0 0 0-.062-.9c-.516-.685-1.504-2.075-2.042-3.362-.553-1.321-.636-3.375-.64-4.377a1.707 1.707 0 0 0-.358-1.05l-3.198-4.064a3.744 3.744 0 0 1-.076.543c-.106.503-.307 1.004-.536 1.5-.134.29-.29.6-.446.914l-.31.626c-.516 1.068-.997 2.227-1.132 3.59-.124 1.26.046 2.73.815 4.481.128.011.257.025.386.044a6.363 6.363 0 0 1 3.326 1.505c.916.79 1.744 1.922 2.415 3.5zM8.199 22.569c.073.012.146.02.22.02.78.024 2.095.092 3.16.29.87.16 2.593.64 4.01 1.055 1.083.316 2.198-.548 2.355-1.664.114-.814.33-1.735.725-2.58l-.01.005c-.67-1.87-1.522-3.078-2.416-3.849a5.295 5.295 0 0 0-2.778-1.257c-1.54-.216-2.952.19-3.84.45.532 2.218.368 4.829-1.425 7.531zM5.533 9.938c-.023.1-.056.197-.098.29L2.82 16.059a1.602 1.602 0 0 0 .313 1.772l4.116 4.24c2.103-3.101 1.796-6.02.836-8.3-.728-1.73-1.832-3.081-2.55-3.831zM9.32 14.01c.615-.183 1.606-.465 2.745-.534-.683-1.725-.848-3.233-.716-4.577.154-1.552.7-2.847 1.235-3.95.113-.235.223-.454.328-.664.149-.297.288-.577.419-.86.217-.47.379-.885.46-1.27.08-.38.08-.72-.014-1.043-.095-.325-.297-.675-.68-1.06a1.6 1.6 0 0 0-1.475.36l-4.95 4.452a1.602 1.602 0 0 0-.513.952l-.427 2.83c.672.59 2.328 2.316 3.335 4.711.09.21.175.43.253.653z',
    ],
  },
];
````

## File: src/features/audience/AudienceProvider.tsx
````typescript
'use client';

import { stripUrlParams } from '../../lib/url-preference';
import { useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import type { AudienceMode } from '../../types';
import {
  AudienceContext,
  resolveInitialAudience,
  type AudienceContextValue,
} from './audienceContext';

const AUDIENCE_CHANGE_EVENT = 'portfolio-audience-change';

function subscribeAudience(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(AUDIENCE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(AUDIENCE_CHANGE_EVENT, callback);
  };
}

function getAudienceSnapshot(): AudienceMode {
  return resolveInitialAudience(window.location.hash, window.location.search);
}

function getAudienceServerSnapshot(): AudienceMode {
  return 'companies';
}

export function AudienceProvider({ children }: { children: ReactNode }) {
  const audience = useSyncExternalStore(
    subscribeAudience,
    getAudienceSnapshot,
    getAudienceServerSnapshot,
  );

  const setAudience = useCallback((nextAudience: AudienceMode) => {
    try {
      localStorage.setItem('audience', nextAudience);
      stripUrlParams(['modo', 'mode']);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(AUDIENCE_CHANGE_EVENT));
  }, []);

  // Um link com ?modo vale como escolha do visitante: salva e limpa a URL.
  useEffect(() => {
    if (/[?&](?:modo|mode)=/i.test(window.location.search + window.location.hash)) {
      setAudience(getAudienceSnapshot());
    }
  }, [setAudience]);

  const toggleAudience = useCallback(() => {
    setAudience(audience === 'companies' ? 'freelance' : 'companies');
  }, [audience, setAudience]);

  const value = useMemo<AudienceContextValue>(
    () => ({ audience, setAudience, toggleAudience }),
    [audience, setAudience, toggleAudience],
  );

  return <AudienceContext.Provider value={value}>{children}</AudienceContext.Provider>;
}
````

## File: src/features/audience/AudienceSwitch.tsx
````typescript
'use client';

import { Briefcase, Sparkles } from 'lucide-react';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { AudienceMode } from '@/types';
import { useAudience } from './audienceContext';

interface AudienceSwitchProps {
  className?: string;
  idSuffix?: string;
  compact?: boolean;
}

const options: {
  id: AudienceMode;
  icon: typeof Briefcase;
  labelKey: 'audience.companies' | 'audience.freelance';
  shortLabelKey: 'audience.companies.short' | 'audience.freelance.short';
}[] = [
  {
    id: 'companies',
    icon: Briefcase,
    labelKey: 'audience.companies',
    shortLabelKey: 'audience.companies.short',
  },
  {
    id: 'freelance',
    icon: Sparkles,
    labelKey: 'audience.freelance',
    shortLabelKey: 'audience.freelance.short',
  },
];

export function AudienceSwitch({
  className,
  compact = false,
}: AudienceSwitchProps) {
  const { audience, setAudience } = useAudience();
  const { t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('audience.label')}
      className={cn(
        'inline-flex items-center gap-1 rounded-full border border-line bg-surface p-1',
        compact ? 'whitespace-nowrap' : 'flex-wrap',
        className,
      )}
    >
      {options.map(({ id, icon: Icon, labelKey, shortLabelKey }) => {
        const active = audience === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setAudience(id)}
            aria-pressed={active}
            aria-label={compact ? t(labelKey) : undefined}
            className={cn(
              'inline-flex cursor-pointer items-center rounded-full font-medium transition-colors duration-150',
              compact
                ? 'min-h-[36px] gap-1.5 px-2.5 py-1 text-xs'
                : 'min-h-[44px] gap-2 px-4 py-2 text-sm',
              active
                ? 'bg-accent text-accent-ink'
                : 'text-muted hover:text-ink',
            )}
          >
            <Icon size={compact ? 13 : 15} className="shrink-0" aria-hidden="true" />
            <span>{t(compact ? shortLabelKey : labelKey)}</span>
          </button>
        );
      })}
    </div>
  );
}
````

## File: src/i18n/LanguageProvider.tsx
````typescript
'use client';

import { stripUrlParams } from '@/lib/url-preference';
import { useCallback, useEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import {
  LanguageContext,
  resolveInitialLanguage,
  translations,
  type Language,
  type LanguageContextValue,
  type Translator,
} from './languageContext';

const LANGUAGE_CHANGE_EVENT = 'portfolio-language-change';

function subscribeLanguage(callback: () => void): () => void {
  window.addEventListener('storage', callback);
  window.addEventListener(LANGUAGE_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(LANGUAGE_CHANGE_EVENT, callback);
  };
}

function getLanguageSnapshot(): Language {
  return resolveInitialLanguage(window.location.hash, window.location.search);
}

function getLanguageServerSnapshot(): Language {
  return 'pt-BR';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getLanguageSnapshot,
    getLanguageServerSnapshot,
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLanguage: Language) => {
    try {
      localStorage.setItem('language', nextLanguage);
      stripUrlParams(['lang']);
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = nextLanguage;
    window.dispatchEvent(new Event(LANGUAGE_CHANGE_EVENT));
  }, []);

  // Um link com ?lang vale como escolha do visitante: salva e limpa a URL.
  useEffect(() => {
    if (/[?&]lang=/i.test(window.location.search + window.location.hash)) {
      setLanguage(getLanguageSnapshot());
    }
  }, [setLanguage]);

  const t = useMemo<Translator>(() => {
    const dictionary = translations[language];
    return (key) => dictionary[key];
  }, [language]);

  const value = useMemo<LanguageContextValue>(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
````

## File: src/test/projects.test.tsx
````typescript
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { profile } from '@/data/profile';
import { featuredProjects, projects } from '@/data/projects';

describe('Projects showcase & real public assets', () => {
  it('garante slugs únicos e 3 projetos em destaque publicados', () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(featuredProjects).toHaveLength(3);
    expect(featuredProjects.every((p) => p.status === 'published')).toBe(true);
  });

  it('mantém os 4 projetos conceituais marcados como coming-soon sem links falsos', () => {
    const concepts = projects.filter((p) => p.tier === 'concept');
    expect(concepts.map((p) => p.slug).sort()).toEqual([
      'almoxarifado-saas',
      'curadoria-copilot',
      'pulso-fortaleza',
      'triagem-helpdesk-ia',
    ]);

    for (const concept of concepts) {
      expect(concept.status).toBe('coming-soon');
      expect(concept.featured).not.toBe(true);
      expect(concept.repoUrl).toBeUndefined();
      expect(concept.demoUrl).toBeUndefined();
      expect(concept.liveUrl).toBeUndefined();
    }
  });

  it('verifica que todo demoUrl aponta para /demos/<pasta>/index.html e existe em public/', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const resumeFile = path.join(publicDir, profile.resumeUrl.replace(/^\//, ''));
    expect(fs.existsSync(resumeFile)).toBe(true);

    const demoProjects = projects.filter((p) => Boolean(p.demoUrl));
    expect(demoProjects.length).toBe(10);
    for (const proj of demoProjects) {
      expect(proj.demoUrl).toMatch(/^\/demos\/[^/]+\/index\.html$/);
      const target = path.join(publicDir, proj.demoUrl!.replace(/^\//, ''));
      expect(fs.existsSync(target)).toBe(true);
    }
  });

  it('classifica o uso de IA em todos os projetos publicados (e não nos conceituais)', () => {
    for (const project of projects) {
      if (project.status === 'published') {
        expect(['manual', 'assisted', 'ai-led']).toContain(project.aiUsage);
      } else {
        expect(project.aiUsage).toBeUndefined();
      }
    }
  });

  it('inclui os três novos estudos de caso publicados com repositório e sem métricas ou liveUrl inventados', () => {
    const newSlugs = [
      'api-clientes-viacep',
      'api-inteligente-orcamento',
      'curriculoia-ats-checker',
    ];

    for (const slug of newSlugs) {
      const proj = projects.find((p) => p.slug === slug);
      expect(proj).toBeDefined();
      expect(proj!.tier).toBe('case-study');
      expect(proj!.status).toBe('published');
      expect(proj!.repoUrl).toMatch(/^https:\/\/github\.com\//);
      expect(proj!.resultsKeys).toBeUndefined();
      expect(proj!.liveUrl).toBeUndefined();
    }
  });
});
````

## File: src/test/theme.test.tsx
````typescript
import fs from 'node:fs';
import path from 'node:path';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { domMax, LazyMotion } from 'motion/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ThemeProvider } from '../features/theme/ThemeProvider';
import { ThemeToggle } from '../features/theme/ThemeToggle';
import { LanguageProvider } from '../i18n/LanguageProvider';

describe('ThemeProvider & ThemeToggle', () => {
  let changeListener: ((event: MediaQueryListEvent) => void) | null = null;
  let prefersDark = false;

  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
    document.head.innerHTML =
      '<meta name="theme-color" content="#f6f5fa" media="(prefers-color-scheme: light)" />' +
      '<meta name="theme-color" content="#110f17" media="(prefers-color-scheme: dark)" />';
    changeListener = null;
    prefersDark = false;

    vi.stubGlobal(
      'matchMedia',
      vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('dark') ? prefersDark : false,
        media: query,
        addEventListener: (_: string, cb: (event: MediaQueryListEvent) => void) => {
          if (query.includes('dark')) changeListener = cb;
        },
        removeEventListener: vi.fn(),
      })),
    );
  });

  function renderThemeToggle() {
    return render(
      <LazyMotion features={domMax}>
        <LanguageProvider>
          <ThemeProvider>
            <ThemeToggle />
          </ThemeProvider>
        </LanguageProvider>
      </LazyMotion>,
    );
  }

  it('detecta prefers-color-scheme quando não há preferência salva', () => {
    prefersDark = true;
    renderThemeToggle();
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#110f17',
    );
  });

  it('migra a chave legada darkMode do localStorage', () => {
    localStorage.setItem('darkMode', 'ativado');
    renderThemeToggle();
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('alterna tema ao clicar, persiste em localStorage("theme") e ignora mudança do sistema depois disso', async () => {
    const user = userEvent.setup();
    renderThemeToggle();

    const btn = screen.getByRole('button', { name: 'Ativar modo escuro' });
    await user.click(btn);

    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(localStorage.getItem('theme')).toBe('dark');
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#110f17',
    );

    // System preference change should be ignored once explicit preference is saved
    changeListener?.({ matches: false } as MediaQueryListEvent);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('acompanha prefers-color-scheme em tempo real quando não há preferência salva', () => {
    renderThemeToggle();
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    prefersDark = true;
    act(() => {
      changeListener?.({ matches: true } as MediaQueryListEvent);
    });
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('define tokens de paleta roxa e a fonte de título no @theme de src/app/globals.css', () => {
    const css = fs.readFileSync(path.resolve(process.cwd(), 'src/app/globals.css'), 'utf8');
    for (const step of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]) {
      expect(css).toContain(`--color-brand-${step}:`);
    }
    expect(css).toContain('--font-space-grotesk');
    expect(css).not.toContain('Bricolage');
    expect(css).toContain('--accent: var(--color-brand-700)');
    expect(css).toContain('--accent: var(--color-brand-400)');
  });
});
````

## File: package.json
````json
{
  "name": "yuricardososmd.github.io",
  "private": true,
  "version": "2.0.0",
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@ai-sdk/google": "^4.0.137",
    "@ai-sdk/react": "^4.0.199",
    "@radix-ui/react-dialog": "^1.1.14",
    "@radix-ui/react-label": "^2.1.7",
    "@radix-ui/react-slot": "^1.2.3",
    "ai": "^7.1.4",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "lucide-react": "^0.468.0",
    "motion": "^14.14.0",
    "next": "^16.5.1",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "resend": "^6.43.1",
    "tailwind-merge": "^3.7.3",
    "zod": "^3.25.0"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.0.0",
    "@testing-library/jest-dom": "^6.9.1",
    "@testing-library/react": "^16.3.3",
    "@testing-library/user-event": "^14.6.14",
    "@types/node": "^22.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.4",
    "eslint": "^9.0.0",
    "eslint-config-next": "^16.5.1",
    "jsdom": "^26.0.0",
    "postcss": "^8.5.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.8.0",
    "typescript-eslint": "^8.0.0",
    "vitest": "^3.0.0"
  }
}
````

## File: README.md
````markdown
# Yuri Cardoso — Portfólio Full Stack & AI

![Next.js 16](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-Gemini_3.5_Flash--Lite-4285F4?style=flat-square&logo=google&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-17%20tests-6E9F18?style=flat-square&logo=vitest&logoColor=white)

Portfólio pessoal e vitrine técnica de **Yuri Cardoso**, migrado de uma SPA em Vite para uma aplicação **Full Stack & AI** em produção com **Next.js 16 (App Router)**, **React 19**, **TypeScript (`strict: true`)**, **Tailwind CSS v4**, **shadcn/ui**, **Zod + Server Actions + Resend** e **Vercel AI SDK**.

[**Acessar Portfólio**](https://yuricardososmd.github.io) · [**Baixar Currículo (PDF)**](./public/curriculo-yuri-cardoso.pdf) · [**LinkedIn**](https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/)

![Preview do Portfólio Yuri Cardoso](./public/og-image.png)

---

## Principais Funcionalidades

### Experiência & Interface
- **Command Palette (`Ctrl+K` / `Cmd+K`):** reconstruída com `shadcn/ui` (`cmdk` + Radix UI) para navegar por rotas e projetos, baixar o currículo, alternar tema/idioma/audiência e abrir o assistente de IA pelo teclado.
- **Internacionalização e Contexto de Audiência:** suporte completo a **`pt-BR` / `en-US`** e alternância de narrativa entre **Empresas** e **Freelance**.
- **Tema Claro/Escuro sem Flash:** tokens semânticos em CSS (Tailwind v4) combinados com script inline anti-flash no `layout.tsx` e leitura segura de estado via `useSyncExternalStore` (zero *hydration mismatch*).
- **Catálogo de Projetos + 10 Demos Legadas:** 18 projetos catalogados com filtros via URL (`searchParams`), páginas individuais de estudo de caso (`/projetos/[slug]`) e 10 mini-projetos estáticos preservados intactos em `public/demos/`.

### Camada Full Stack & IA Aplicada
- **Assistente de IA em Streaming (`/api/chat`):** integrado ao portfólio via `Sheet` (`shadcn/ui`) usando **Vercel AI SDK** (`@ai-sdk/google` com `gemini-3.5-flash-lite` e `@ai-sdk/react`), respondendo perguntas de recrutadores estritamente ancoradas nos dados reais do portfólio (`src/data/ai-context.ts`).
- **Formulário de Contato Ponta a Ponta:** implementado com **Next.js Server Actions**, **`useActionState` (React 19)**, validação tipada com **Zod**, envio real via **Resend**, proteção silenciosa contra bots (**honeypot**) e **rate limiting por IP**.
- **SEO & Performance Nativos:** tipografia otimizada via `next/font/google` (`Space Grotesk`, `IBM Plex Sans`, `IBM Plex Mono`), imagens com `next/image`, JSON-LD (`Person`) e Metadata API dinâmica (`robots.ts`, `sitemap.ts`, `manifest.ts`).

---

## Stack Tecnológica

| Camada | Tecnologias |
| :--- | :--- |
| **Core** | Next.js 16 (App Router / Turbopack), React 19, TypeScript (`strict: true`) |
| **Estilização** | Tailwind CSS v4 (CSS-first com `@import "tailwindcss"` e `@theme`, sem `tailwind.config.*`) |
| **UI & Animações** | shadcn/ui (Radix UI + `cmdk`), `lucide-react`, `motion` |
| **Backend & Validação** | Next.js Server Actions, Zod, Resend, Rate Limiter em memória, Honeypot |
| **IA Aplicada** | Vercel AI SDK (`ai`, `@ai-sdk/google`, `@ai-sdk/react`) + Gemini 3.5 Flash-Lite |
| **Qualidade & Testes** | Vitest, Testing Library, ESLint (`eslint-config-next`), TypeScript `noEmit` |

---

## Decisões de Arquitetura

- **Server Components por padrão:** páginas e estruturas estáticas rodam no servidor, isolando `"use client"` apenas nas folhas interativas (`CommandPalette`, `ContactForm`, `PortfolioAssistant`, filtros e animações).
- **Hidratação segura no React 19:** os providers de tema, idioma e audiência utilizam `useSyncExternalStore` para sincronizar preferências do navegador sem divergência entre SSR e cliente.
- **Grounding factual na IA:** o prompt de sistema em `src/data/ai-context.ts` consolida automaticamente os dados tipados de `profile`, `projects`, `experiences`, `education`, `stack`, `services`, `certificates` e `events`, evitando alucinações sobre experiências inexistentes.
- **Degradação graciosa sem chaves:** o projeto sobe, compila e funciona localmente mesmo sem configurar `RESEND_API_KEY` ou `GOOGLE_GENERATIVE_AI_API_KEY`.

---

## Rotas e Endpoints

| Rota / Endpoint | Tipo | Descrição |
| :--- | :--- | :--- |
| `/` | SSG | Página inicial (Hero, destaques, resumo e navegação) |
| `/projetos` | SSG + Client Filter | Catálogo completo com filtros sincronizados na URL |
| `/projetos/[slug]` | SSG (`generateStaticParams`) | Página dedicada de estudo de caso e detalhes do projeto |
| `/servicos` | SSG | Ofertas de serviços e escopos de atuação |
| `/sobre` | SSG | Trajetória, formação, certificações, stack e eventos |
| `/contato` | SSG + Server Action | Formulário validado com Zod + envio via Resend |
| `/api/chat` | Route Handler (Streaming) | Endpoint do Assistente de IA com validação Zod e rate limit |
| `/demos/<projeto>/index.html` | Estático (`public/`) | 10 mini-projetos HTML/CSS/JS legados preservados |
| `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest` | Metadata API | Metadados de SEO e PWA gerados dinamicamente |

---

## Estrutura de Pastas

```text
src/
├── actions/            # Server Actions tipadas (contact.ts)
├── app/                # Rotas App Router, layout.tsx, globals.css, SEO e /api/chat
├── assets/             # Imagens otimizadas dos projetos e ícones da stack
├── components/
│   ├── ai/             # AssistantProvider e Sheet do Assistente de IA (useChat)
│   ├── layout/         # Header, Footer e AppShell
│   ├── sections/       # Home, Catálogo, Detalhe de Projeto, Serviços, Sobre e Contato
│   ├── ui/             # Componentes shadcn/ui (Radix UI + cmdk)
│   └── command-palette.tsx
├── data/               # Dados tipados (profile, projects, experiences, stack, ai-context)
├── features/           # Contextos de Tema e Audiência, ProjectCard e previews visuais
├── i18n/               # Dicionários tipados pt-BR / en-US
├── lib/                # utils.ts, rate-limit.ts e schemas/contact.ts
└── test/               # Suíte de testes unitários e de integridade (Vitest)
public/
├── demos/              # 10 mini-projetos estáticos preservados intactos
├── assets/             # Foto de perfil
├── og-image.png        # Imagem OpenGraph
└── curriculo-yuri-cardoso.pdf
```

---

## Variáveis de Ambiente

Crie um arquivo `.env.local` a partir do `.env.example` na raiz do projeto:

| Variável | Obrigatória | Descrição |
| :--- | :--- | :--- |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Para o Assistente de IA | Chave da API Gemini (Google AI Studio) usada em `/api/chat` (`gemini-3.5-flash-lite`). |
| `RESEND_API_KEY` | Para envio real de e-mail | Chave da API Resend usada em `src/actions/contact.ts`. |
| `RESEND_FROM_EMAIL` | Opcional | Remetente verificado no Resend (padrão: `Portfolio <onboarding@resend.dev>`). |
| `CONTACT_TO_EMAIL` | Opcional | E-mail de destino das mensagens (padrão: `yu.cardoso10@gmail.com`). |
| `NEXT_PUBLIC_SITE_URL` | Recomendada em produção | URL pública usada em `metadataBase`, `sitemap.xml` e `robots.txt`. |

> **Modo local sem chaves:** em desenvolvimento, se `RESEND_API_KEY` estiver ausente, o formulário de contato valida os campos normalmente e retorna sucesso simulado com log no terminal. Em produção, a falta da chave retorna erro e orienta a usar o e-mail direto. Se `GOOGLE_GENERATIVE_AI_API_KEY` estiver ausente, `/api/chat` retorna HTTP `503` com aviso amigável na interface sem quebrar a aplicação.

---

## Como Rodar Localmente

**Pré-requisitos:** Node.js 20+ e npm.

```bash
# 1. Clone o repositório
git clone https://github.com/YuriCardosoSMD/YuriCardosoSMD.github.io.git
cd YuriCardosoSMD.github.io

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env.local

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` no navegador.

---

## Scripts e Qualidade

| Comando | Descrição |
| :--- | :--- |
| `npm run dev` | Inicia o servidor de desenvolvimento Next.js |
| `npm run build` | Gera o build de produção (Turbopack) |
| `npm run start` | Executa o servidor de produção após o build |
| `npm run typecheck` | Verificação estrita de tipos (`tsc --noEmit`) |
| `npm run lint` | Análise estática com ESLint (`eslint-config-next`) |
| `npm test` | Executa a suíte de testes unitários com Vitest |

**Cobertura atual da suíte (`src/test/`):** 6 arquivos e 17 testes validando integridade de projetos/assets, dicionários i18n, tokens de tema, schema Zod do formulário, rate limiter por IP e consolidação do contexto da IA.

---

## Deploy na Vercel

1. Importe o repositório na [Vercel](https://vercel.com/new) (o framework **Next.js** é detectado automaticamente).
2. Em **Settings → Environment Variables**, cadastre `GOOGLE_GENERATIVE_AI_API_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL` e `NEXT_PUBLIC_SITE_URL` com a URL final de produção.
3. Faça o deploy e valide `/sitemap.xml`, `/robots.txt`, `/curriculo-yuri-cardoso.pdf` e o streaming em `/api/chat`.

---

## Contato

**Yuri Cardoso** — Desenvolvedor Full Stack  
- E-mail: `yu.cardoso10@gmail.com`
- Currículo: [`curriculo-yuri-cardoso.pdf`](./public/curriculo-yuri-cardoso.pdf)
- LinkedIn: [linkedin.com/in/yuri-da-silva-cardoso-515886215](https://www.linkedin.com/in/yuri-da-silva-cardoso-515886215/)
````

## File: src/features/projects/previews/ProjectVisual.tsx
````typescript
'use client';

import { ArrowLeftRight } from 'lucide-react';
import Image from 'next/image';
import { useLanguage } from '@/i18n/languageContext';
import { cn } from '@/lib/utils';
import type { Project } from '@/types';

interface ProjectVisualProps {
  project: Project;
  className?: string;
  priority?: boolean;
}

function BlueprintSvg({
  nodes,
  codeTag,
}: {
  nodes: string[];
  codeTag: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-line-strong bg-canvas/70 p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-medium text-signal-ink">
          {codeTag}
        </span>
        <span className="font-mono text-[10px] text-muted">SPEC // SVG</span>
      </div>

      <svg
        viewBox="0 0 360 110"
        role="img"
        aria-hidden="true"
        className="my-2 h-24 w-full text-ink"
      >
        <defs>
          <marker
            id="bp-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" className="text-accent" />
          </marker>
        </defs>

        {nodes.slice(0, 4).map((label, idx) => {
          const positions = [
            { x: 10, y: 12 },
            { x: 194, y: 12 },
            { x: 10, y: 66 },
            { x: 194, y: 66 },
          ];
          const pos = positions[idx];
          return (
            <g key={label} transform={`translate(${pos.x}, ${pos.y})`}>
              <rect
                width="156"
                height="32"
                rx="8"
                fill="var(--bg-surface)"
                stroke="var(--border-strong)"
                strokeDasharray="4 3"
                strokeWidth="1.2"
              />
              <circle
                cx="14"
                cy="16"
                r="3.5"
                fill={idx === 3 ? 'var(--signal)' : 'var(--accent)'}
              />
              <text
                x="26"
                y="20"
                fill="var(--fg-ink)"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Connection lines */}
        <line
          x1="166"
          y1="28"
          x2="190"
          y2="28"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          markerEnd="url(#bp-arrow)"
        />
        <line
          x1="272"
          y1="44"
          x2="272"
          y2="62"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          markerEnd="url(#bp-arrow)"
        />
        <line
          x1="194"
          y1="82"
          x2="170"
          y2="82"
          stroke="var(--signal-ink)"
          strokeWidth="1.4"
          strokeDasharray="3 3"
          markerEnd="url(#bp-arrow)"
        />
      </svg>

      <div className="flex items-center justify-between font-mono text-[10px] text-muted">
        <span>01 → 04</span>
        <span>ARCHITECTURE DRAFT</span>
      </div>
    </div>
  );
}

export function ProjectVisual({ project, className, priority = false }: ProjectVisualProps) {
  const { t } = useLanguage();

  if (project.preview === 'image' && project.image) {
    return (
      <div
        className={cn(
          'relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-line bg-canvas',
          className,
        )}
      >
        <Image
          src={project.image}
          alt={project.altKey ? t(project.altKey) : t(project.titleKey)}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 640px"
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    );
  }

  if (project.preview === 'currency-ui') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          'flex aspect-[16/10] w-full flex-col justify-between overflow-hidden rounded-xl border border-line bg-canvas p-4',
          className,
        )}
      >
        <div className="flex items-center justify-between font-mono text-[11px] text-muted">
          <span>open.er-api.com/v6</span>
          <span className="rounded bg-surface border border-line px-1.5 py-0.5 text-muted">ratesCache</span>
        </div>
        <div className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface p-3">
          <div>
            <span className="block font-mono text-[10px] text-muted">USD</span>
            <span className="font-display text-lg font-bold text-ink">100.00</span>
          </div>
          <ArrowLeftRight size={16} className="text-muted" />
          <div className="text-right">
            <span className="block font-mono text-[10px] text-muted">BRL</span>
            <span className="font-display text-lg font-bold text-ink">578.40</span>
          </div>
        </div>
        <div className="flex justify-between font-mono text-[10px] text-muted">
          <span>fetch() async/await</span>
          <span>EUR · GBP · JPY</span>
        </div>
      </div>
    );
  }

  const codeTags: Record<string, string> = {
    'blueprint-copilot': 'LLM + PGVECTOR',
    'blueprint-helpdesk': 'RAG WORKER',
    'blueprint-pulso': 'POLARS + DUCKDB',
    'blueprint-saas': 'TRPC + DRIZZLE',
  };

  return (
    <div className={cn('aspect-[16/10] w-full', className)}>
      <BlueprintSvg
        nodes={project.architectureNodes}
        codeTag={codeTags[project.preview] ?? 'BLUEPRINT'}
      />
    </div>
  );
}
````

## File: src/i18n/en-US.ts
````typescript
import type { ptBR } from './pt-BR';

export const enUS = {
  // Navigation & global controls
  'skip.content': 'Skip to main content',
  'nav.main': 'Main navigation',
  'nav.home': 'Home',
  'nav.projects': 'Projects',
  'nav.services': 'Services',
  'nav.about': 'About',
  'nav.contact': 'Contact',
  'nav.openMenu': 'Open menu',
  'theme.toLight': 'Switch to light mode',
  'theme.toDark': 'Switch to dark mode',
  'theme.lightLabel': 'Light',
  'theme.darkLabel': 'Dark',
  'language.selector': 'Select language',
  'language.pt': 'PT',
  'language.en': 'EN',
  'language.ptFull': 'Português (Brasil)',
  'language.enFull': 'English (US)',
  'command.trigger': 'Search',
  'command.shortcut': 'Ctrl+K',
  'command.placeholder': 'Go to page, project, or action...',
  'command.empty': 'No matching results.',
  'command.group.pages': 'Pages',
  'command.group.projects': 'Projects',
  'command.group.actions': 'Quick actions',
  'command.action.toggleTheme': 'Toggle light/dark theme',
  'command.action.toggleLang': 'Switch language to Portuguese (PT-BR)',
  'command.action.toggleAudience': 'Switch view mode',
  'command.action.copyEmail': 'Copy email (yu.cardoso10@gmail.com)',
  'command.action.downloadCv': 'Download resume (PDF)',

  // Audience switcher
  'audience.label': 'Audience view',
  'audience.companies': 'Companies & recruiters',
  'audience.companies.short': 'Companies',
  'audience.freelance': 'Projects & freelance',
  'audience.freelance.short': 'Freelance',

  // Meta & utilities
  'error.title': 'Something went wrong',
  'error.description': 'An unexpected error occurred while rendering this page.',
  'error.reload': 'Reload page',
  'availability.status': 'Open to full-time (CLT) roles and freelance projects',
  'resume.download': 'Download resume (PDF)',
  'social.email': 'Email',
  'social.copied': 'Email copied',
  'social.copyEmail': 'Copy email',

  // Hero & Living Schematic
  'hero.headline.companies':
    'Full-stack developer: Node.js, TypeScript, and React.',
  'hero.headline.freelance':
    'Websites, web systems, and automations built to solve a real problem in your business.',
  'hero.sub.companies':
    'I currently build Node.js back-end features at IPREDE, in a UFC outreach project, and work in chatbot curation at Lanlink.',
  'hero.sub.freelance':
    'From clean interfaces to structured databases, I deliver fast applications, metrics dashboards, and automated workflows built to stay maintainable.',
  'hero.cta.primary.companies': 'View projects',
  'hero.cta.secondary.companies': 'Download resume (PDF)',
  'hero.cta.primary.freelance': 'Request a quote',
  'hero.cta.secondary.freelance': 'Explore services',

  'schematic.title': 'Living schematic',
  'schematic.hint': 'Select a node to inspect context',
  'schematic.node.interface.companies': 'Interface',
  'schematic.node.interface.freelance': 'Your site',
  'schematic.node.interface.detail.companies':
    'React, TypeScript, and Tailwind CSS with accessibility, responsiveness, and light/dark theming.',
  'schematic.node.interface.detail.freelance':
    'Fast, accessible pages adapted from mobile to desktop to turn visitors into leads.',
  'schematic.node.api.companies': 'API & Logic',
  'schematic.node.api.freelance': 'Your system',
  'schematic.node.api.detail.companies':
    'Node.js, TypeScript, and Python structuring authentication, validation, and REST integrations.',
  'schematic.node.api.detail.freelance':
    'Custom web systems with user records, access roles, reservations, and external integrations.',
  'schematic.node.data.companies': 'Data & SQL',
  'schematic.node.data.freelance': 'Your data',
  'schematic.node.data.detail.companies':
    'Relational and NoSQL modeling with Oracle SQL, PostgreSQL, and real-time Firebase Firestore.',
  'schematic.node.data.detail.freelance':
    'Metrics dashboards, structured reporting, and reliable databases for clearer decisions.',
  'schematic.node.ai.companies': 'AI & Automation',
  'schematic.node.ai.freelance': 'Automation',
  'schematic.node.ai.detail.companies':
    'Hands-on chatbot curation (BLIP), intent analysis, and LLM-assisted workflow automation.',
  'schematic.node.ai.detail.freelance':
    'Virtual assistants, automated ticket triage, and workflows that cut repetitive manual work.',
  'schematic.viewRelated': 'View related projects',
  'schematic.viewServices': 'See how I work',

  // Home sections
  'home.featured.title': 'Case studies & technical blueprints',
  'home.featured.all': 'Explore all projects',
  'home.stack.title': 'Stack by practical context',
  'project.portfolio.alt': 'Yuri Cardoso portfolio home page',
  'home.tools.title.lead': 'Tools I',
  'home.tools.title.highlight': 'use',
  'home.tools.aria': 'Tools and technologies I use',
  'home.trajectory.title': 'Background snapshot',
  'home.trajectory.more': 'View full background & certifications',
  'home.services.title': 'How I can help with your project',
  'home.services.all': 'See services & workflow',
  'home.contact.title': "Let's talk",
  'home.contact.subtitle.companies': 'Open to full-time (CLT) junior full-stack or back-end developer roles.',
  'home.contact.subtitle.freelance':
    'Have a website, internal tool, or automation in mind? Share the context so we can scope the best path.',
  'home.contact.cta': 'Go to contact',

  // Stack
  'stack.group.web': 'Core Web & Front-end',
  'stack.group.backend': 'Back-end & Data',
  'stack.group.ai': 'AI, Automation & Tooling',
  'stack.group.learning': 'Deepening now',
  'stack.item.react.context': 'Component systems & SPAs · Portfolio v2',
  'stack.item.typescript.context': 'Strict typing & custom hooks · Portfolio v2',
  'stack.item.htmlcss.context': 'Semantics, Flexbox, SCSS · Mandacaru & Demos',
  'stack.item.tailwind.context': 'Semantic design tokens · Portfolio v2',
  'stack.item.javascript.context': 'DOM, async-await APIs · Inventory & Demos',
  'stack.item.nodejs.context': 'REST APIs & integrations · Studies & SaaS',
  'stack.item.firebase.context': 'Real-time Firestore sync · Inventory System',
  'stack.item.sql.context': 'Oracle SQL, PL/SQL & PostgreSQL · Modeling',
  'stack.item.python.context': 'Automation & data processing · Studies',
  'stack.item.chatbot.context': 'Dialogue curation & metrics · Lanlink / BLIP',
  'stack.item.genai.context': 'Generative AI & prompting · IEL 3.0 cert',
  'stack.item.git.context': 'GitHub Actions CI/CD & Vitest · Portfolio',
  'stack.item.linux.context': 'CLI environment & IT support · IFCE & ITIL',
  'stack.item.llmrag.context': 'Embeddings, pgvector & agents · Curadoria Copilot',
  'stack.item.dataeng.context': 'Polars & DuckDB pipelines · Pulso Fortaleza',
  'stack.item.trpc.context': 'Typed multi-tenant APIs · Almoxarifado SaaS',
  'stack.item.nextjs.context': 'App Router, API routes & Prisma ORM · Portfolio & CurrículoIA',
  'stack.item.javaspring.context': 'REST APIs, OpenFeign, Spring AI & Flyway · ViaCEP & BudgetAI',
  'stack.filterHint': 'Filter projects',

  // Projects - page, filters, drawer
  'projects.page.title': 'Projects & lab',
  'projects.filter.category': 'Filter by category',
  'projects.filter.status': 'Filter by status',
  'projects.filter.all': 'All',
  'projects.filter.cat.web': 'Web Full-Stack',
  'projects.filter.cat.ai': 'AI & Automation',
  'projects.filter.cat.data': 'Data',
  'projects.filter.cat.interactive': 'Interactive & Games',
  'projects.filter.status.all': 'All statuses',
  'projects.filter.status.published': 'Published',
  'projects.filter.status.comingSoon': 'Coming soon',
  'projects.filter.activeTech': 'Technology:',
  'projects.filter.clearTech': 'Clear technology filter',
  'projects.filter.reset': 'Reset filters',
  'projects.filter.aiUsage': 'Filter by AI usage',
  'projects.filter.ai.all': 'Any method',
  'projects.aiUsage.label': 'How it was built',
  'projects.aiUsage.manual': 'Hand-coded',
  'projects.aiUsage.assisted': 'AI-assisted',
  'projects.aiUsage.ai-led': 'Mostly AI-generated',
  'projects.aiUsage.manual.desc': 'Code written entirely by hand, without AI tools.',
  'projects.aiUsage.assisted.desc': 'Code written by hand, with AI as occasional support for lookups and reviews. I have near-full command of the entire codebase.',
  'projects.aiUsage.ai-led.desc': 'Code mostly generated with AI agents under direction. I know the architecture, understand what was built, and can modify it when needed.',
  'projects.empty': 'No projects match the selected filters.',
  'projects.section.featured': 'Completed projects',
  'projects.section.inProgress': 'In progress',
  'projects.section.inProgressSubtitle':
    'Conceptual blueprints and architectures in specification — no published codebase yet.',
  'projects.section.lab': 'Lab & interactive browser demos',
  'projects.section.labSubtitle':
    'Curated selection of interactive browser experiments.',
  'projects.lab.featured': 'Top picks',
  'projects.lab.all': 'All',
  'projects.status.published': 'Published',
  'projects.status.comingSoon': 'Coming soon',
  'projects.tier.caseStudy': 'Case study',
  'projects.tier.concept': 'Blueprint',
  'projects.tier.lab': 'Interactive demo',
  'projects.action.details': 'Details',
  'projects.action.demo': 'Live demo',
  'projects.action.code': 'View code',
  'projects.drawer.problem': 'Problem & context',
  'projects.drawer.proposal': 'Planned proposal',
  'projects.drawer.role': 'My role',
  'projects.drawer.architecture': 'Architecture',
  'projects.drawer.highlights': 'Technical highlights',
  'projects.drawer.results': 'Results',
  'projects.drawer.stack': 'Stack & tags',
  'projects.drawer.comingSoonNotice':
    'Conceptual project in specification phase — no published codebase yet. Planned architecture and stack are detailed below.',
  'projects.drawer.discussIdea': 'Discuss this project',

  // Individual projects
  'project.stock.title': 'Inventory Management System',
  'project.stock.summary':
    'Real-time inventory control with project reservations and camera-based QR Code scanning.',
  'project.stock.problem':
    'Built during the Integrated Project course (UFC) for Instituto Robótica Sustentável to track shared hardware across workshops without manual spreadsheets.',
  'project.stock.role':
    'Led the serverless back-end, database modeling, and real-time sync in Firebase Firestore while supporting front-end flows.',
  'project.stock.arch':
    'Web client connected directly to Firestore with live stock listeners, QR label printing, and automated reservation checkout.',
  'project.stock.h1': 'Data modeling and real-time sync with Firebase Firestore',
  'project.stock.h2': 'QR Code label generation and in-browser camera scanning',
  'project.stock.h3': 'Project-based item reservations with automatic return to stock',
  'project.stock.alt': 'Inventory Management System screen',

  'project.portfolio.title': 'Personal Portfolio (v2)',
  'project.portfolio.summary': 'Bilingual Next.js + React + TypeScript application with zero-FOUC light/dark theming, command palette, filterable showcase, and an AI assistant.',
  'project.portfolio.problem':
    'Communicate a full-stack profile expanding into AI and data clearly to both recruiters and freelance clients without bloated templates.',
  'project.portfolio.role': 'Information architecture, semantic CSS token system, Motion interactions, contact form with Server Actions, and an AI assistant integrated with Gemini.',
  'project.portfolio.arch': 'Next.js (App Router) application with per-page routes, React components typed with strict TypeScript, Tailwind CSS v4, an API route for the AI assistant, Zod validation, and Vitest tests.',
  'project.portfolio.h1': 'Light/dark theme system with semantic tokens and anti-FOUC inline script',
  'project.portfolio.h2': 'PT-BR/EN-US internationalization with TypeScript-enforced key parity',
  'project.portfolio.h3': 'Audience mode switcher and Ctrl+K command palette',

  'project.mandacaru.title': 'Mandacaru Games',
  'project.mandacaru.summary':
    'Complete multi-screen interface for a fictional game studio with showcase, ZIP lookup, and paginated directory.',
  'project.mandacaru.problem':
    'Apply Graphic Interface Design principles (UFC) across a cohesive multi-screen user registration and catalog flow.',
  'project.mandacaru.role':
    'Built all three screens, real-time form validation, postal code lookup, and avatar image upload.',
  'project.mandacaru.arch':
    'Modular HTML/CSS/JS screens consuming a ZIP code API via fetch alongside client-side pagination state.',
  'project.mandacaru.h1': 'Responsive game catalog showcase focused on visual hierarchy',
  'project.mandacaru.h2': 'Real-time form validation, ZIP lookup, and avatar preview',
  'project.mandacaru.h3': 'Paginated user directory with client-side filtering',
  'project.mandacaru.alt': 'Mandacaru Games screen',
  'project.diffusion.title': 'Diffusion Project',
  'project.diffusion.summary': 'Web portal (SPA) for English classes and assignments, with separate student and teacher access and management of classes, assignments, and grades.',
  'project.diffusion.problem': 'Bring classes, submissions, and grades together in a secure app with data integrity and access control between teachers and students.',
  'project.diffusion.role': 'End-to-end personal project: database modeling, business rules, security, and UI, using AI-agent-assisted workflows to speed up delivery and technical validation.',
  'project.diffusion.arch': 'Responsive SPA connected to Supabase (PostgreSQL) with versioned SQL migrations, RPCs, performance indexes, and multi-tab sync via an outbox.',
  'project.diffusion.h1': 'Relational database on Supabase with versioned migrations, RPCs, and grade integrity',
  'project.diffusion.h2': 'Security with CSP, SRI (sha384), token hashing, invitation system, and per-IP rate limiting',
  'project.diffusion.h3': 'Multi-tab sync (outbox) and performance indexes',
  'project.diffusion.alt': 'Diffusion login screen with student and teacher access',

  'project.viacep.title': 'Client API with ViaCEP',
  'project.viacep.summary':
    'Spring Boot REST API for client management with automatic ZIP-based address lookup via ViaCEP and fallback to BrasilAPI.',
  'project.viacep.problem':
    'Prevent manual address typos and keep client registration working when an external ZIP code provider goes down.',
  'project.viacep.role':
    'Architecture and implementation of the Java/Spring Boot API, fallback provider chain, OpenAPI docs, tests, Docker setup, and static UI served at /static.',
  'project.viacep.arch':
    'REST controllers call ClienteService and EnderecoResolver (local DB cache), delegating to CepProviderChain (configurable Strategy via cep.providers=viacep,brasilapi) with OpenFeign clients plus a vanilla HTML/CSS/JS light/dark UI served at /static.',
  'project.viacep.h1':
    'Applied Design Patterns: Strategy (ZIP providers), Facade, Proxy, and Singleton',
  'project.viacep.h2':
    'Standardized errors with ProblemDetail (RFC 7807), Bean Validation, and OpenAPI/Swagger docs with 400, 404, and 502 examples',
  'project.viacep.h3':
    'ZIP cache with race-condition handling, unit and integration tests, JaCoCo coverage, GitHub Actions CI, and Docker/docker-compose',
  'project.viacep.alt':
    'Client API web interface with ZIP-based registration form, address preview, and client table',

  'project.budgetai.title': 'Smart Budget API (BudgetAI)',
  'project.budgetai.summary':
    'Personal finance tracker with an AI assistant that checks balances and logs income and expenses via text or voice.',
  'project.budgetai.problem':
    'Logging everyday expenses adds friction; with the assistant, users can simply speak or type natural commands like "Log a $25 Uber ride".',
  'project.budgetai.role':
    'Full-stack development of the Spring Boot API with Spring AI (function calling, voice, and conversation memory), Flyway migrations, tests, and React + TypeScript dashboard.',
  'project.budgetai.arch':
    'React + Vite front-end (Recharts dashboard) connected to a Spring Boot API and BudgetAssistantService with tool calling (TransactionTools), conversation memory, and Flyway-migrated database (PostgreSQL profile ready).',
  'project.budgetai.h1':
    'Function-calling assistant (TransactionTools) executing real queries and transactions with per-conversation memory',
  'project.budgetai.h2':
    'Voice commands with in-browser recording (MediaRecorder), transcription (speech-to-text), and spoken replies (text-to-speech)',
  'project.budgetai.h3':
    'Income, expense, and balance dashboard with category/monthly charts, period filters, AI rate limiting, and CI-backed tests',
  'project.budgetai.alt':
    'BudgetAI dark dashboard showing financial summary, charts, and AI assistant',

  'project.curriculoia.title': 'CurrículoIA (ATS Checker)',
  'project.curriculoia.summary':
    'SaaS that compares a resume against a job description, scores ATS compatibility, and generates AI cover letters.',
  'project.curriculoia.problem':
    'Candidates get filtered out by ATS screeners without knowing which keywords and skills are missing from their resume.',
  'project.curriculoia.role':
    'Full-stack development in Next.js App Router, AI analysis layer with heuristic fallback, Prisma modeling, session auth, plan limits, and tests.',
  'project.curriculoia.arch':
    'Next.js App Router (/api/analyze, /api/cover-letter, and /api/plan routes) with dedicated prompts and heuristic fallback, Prisma ORM (SQLite in dev, PostgreSQL in production), and middleware-backed session auth.',
  'project.curriculoia.h1':
    'Score gauge analysis with strengths, gaps, copyable missing keywords, actionable suggestions, and searchable history',
  'project.curriculoia.h2':
    'FREE/PRO plans with usage tracking and a limit of 5 cover letters per analysis',
  'project.curriculoia.h3':
    'Custom authentication, light/dark theme, loading/error/not-found states, printable reports, and Vitest test suite',
  'project.curriculoia.alt':
    'CurrículoIA homepage showing an ATS diagnostic preview, match score gauge, and missing keywords',

  // 4 conceptual projects (all 'coming-soon')
  'project.copilot.title': 'Curadoria Copilot',
  'project.copilot.summary':
    'Chatbot conversation log analyzer that clusters failing intents, drafts flow fixes with LLMs, and tracks impact.',
  'project.copilot.problem':
    'Curation teams spend hours scanning raw transcripts to spot where bots lose users. This concept automates diagnosis based on my daily work at Lanlink.',
  'project.copilot.role':
    'Planned end-to-end architecture: transcript ingestion, semantic clustering, and human-in-the-loop review UI.',
  'project.copilot.arch':
    'FastAPI service ingests logs, stores embeddings in PostgreSQL + pgvector, groups drop-offs, and proposes LLM-assisted flow edits.',
  'project.copilot.h1': 'Embedding pipeline to surface uncovered user intents',
  'project.copilot.h2': 'LLM-drafted response revisions with mandatory human approval',
  'project.copilot.h3': 'Before/after retention and handoff rate comparison per flow node',

  'project.helpdesk.title': 'AI Helpdesk Triage',
  'project.helpdesk.summary':
    'Triage agent that classifies support tickets, assigns priority, and drafts replies via RAG over internal docs.',
  'project.helpdesk.problem':
    'In L1/L2 IT support, significant time goes into categorizing repetitive tickets and hunting procedures across scattered wikis.',
  'project.helpdesk.role':
    'Design of the Node.js/TypeScript event orchestrator with job queues and retrieval-augmented generation.',
  'project.helpdesk.arch':
    'Webhooks receive tickets, enqueue async workers, query indexed docs in PostgreSQL, and return category, priority, and a cited draft.',
  'project.helpdesk.h1': 'Structured-output ticket classification by urgency and domain',
  'project.helpdesk.h2': 'RAG retrieval over internal runbooks with source citations',
  'project.helpdesk.h3': 'Auditable execution logs and safe fallback on low confidence',

  'project.pulso.title': 'Pulso Fortaleza',
  'project.pulso.summary':
    'Open civic data pipeline for Fortaleza mobility and weather with scheduled ingestion and interactive charts.',
  'project.pulso.problem':
    'Municipal transit and weather datasets often sit in disconnected CSVs or raw endpoints that are hard to compare over time.',
  'project.pulso.role':
    'Analytical modeling in Python, scheduled ingestion workflows, and lightweight SVG visualizations on the front-end.',
  'project.pulso.arch':
    'GitHub Actions runs daily Polars jobs, aggregates series into DuckDB/PostgreSQL, and serves static slices to a React dashboard.',
  'project.pulso.h1': 'Automated Polars ingestion and cleanup with zero dedicated server cost',
  'project.pulso.h2': 'Columnar analytical storage for fast neighborhood and hourly rollups',
  'project.pulso.h3': 'Responsive pure-SVG charts calibrated for light and dark themes',

  'project.saas.title': 'Almoxarifado SaaS',
  'project.saas.summary':
    'Multi-tenant evolution of the Inventory System for labs, NGOs, and makerspaces with RBAC and typed APIs.',
  'project.saas.problem':
    'Grow the UFC academic tool into an isolated multi-organization platform with audit trails, role permissions, and relational integrity.',
  'project.saas.role':
    'Full-stack TypeScript architecture shared between a React client and a Fastify + tRPC API over PostgreSQL.',
  'project.saas.arch':
    'Typed monorepo using Drizzle ORM, tenant isolation, session-based auth, and Dockerized local/prod setup.',
  'project.saas.h1': 'End-to-end type safety between client and API via tRPC and Zod',
  'project.saas.h2': 'Role-based access control (admin, operator, requester)',
  'project.saas.h3': 'Auditable loan history and batch QR label generation',

  // 11 lab projects
  'project.memoryGame.title': 'Pop Memory Game',
  'project.memoryGame.summary':
    'Memory card game featuring pop artists, validated player login, timer, and randomized decks.',
  'project.memoryGame.problem':
    'Practice state transitions, deck shuffling logic, and lightweight browser session storage.',
  'project.memoryGame.role': 'Built end-to-end with vanilla HTML, CSS, and JavaScript.',
  'project.memoryGame.arch':
    'Validated login saves player name in localStorage before initializing a randomized card grid and timer.',
  'project.memoryGame.h1': 'Validated login with persisted player name',
  'project.memoryGame.h2': 'Automatic card pairing and shuffling on every match',
  'project.memoryGame.h3': 'Live match timer and win-state detection',
  'project.memoryGame.alt': 'Pop Memory Game screen',

  'project.quiz.title': 'Game Soundtrack Quiz',
  'project.quiz.summary':
    'Interactive music quiz where players listen to game soundtrack snippets and guess the title.',
  'project.quiz.problem':
    'Coordinate multiple HTML5 audio players so tracks never overlap while scoring answers immediately.',
  'project.quiz.role': 'Layout design, audio playback coordination, and scoring logic.',
  'project.quiz.arch':
    'Event listeners pause sibling <audio> elements on play and validate selections against the answer key.',
  'project.quiz.h1': 'Mutual pause logic across multiple audio players',
  'project.quiz.h2': 'Immediate visual feedback on option selection',
  'project.quiz.h3': 'Instant score calculation across all rounds',
  'project.quiz.alt': 'Game Soundtrack Quiz screen',

  'project.event.title': 'Music Event Page (aespa)',
  'project.event.summary':
    'Promotional concert landing page featuring a sticky scroll header, ticket tiers, and mobile menu.',
  'project.event.problem':
    'Build a visually rich event landing page that stays clear and navigable on small screens.',
  'project.event.role': 'Semantic HTML structure, responsive CSS, and menu toggle scripts.',
  'project.event.arch':
    'Scroll listener toggles sticky header state alongside a mobile navigation drawer.',
  'project.event.h1': 'Scroll-aware sticky navigation header',
  'project.event.h2': 'Dedicated mobile navigation menu',
  'project.event.h3': 'Ticket tier cards, media showcase, and sign-up form',
  'project.event.alt': 'Music Event Page screen',

  'project.landingpage.title': 'Pocket Script Landing Page',
  'project.landingpage.summary':
    'Thematic landing page for the Pocket Script team structured with modular SCSS and scroll reveals.',
  'project.landingpage.problem':
    'Organize a multi-section stylesheet using scalable SCSS partials.',
  'project.landingpage.role': 'SCSS partial architecture, responsive layout, and reveal animations.',
  'project.landingpage.arch':
    'SCSS split into abstracts, base, components, and layout partials compiled to static CSS.',
  'project.landingpage.h1': 'Modular SCSS architecture split into clean partials',
  'project.landingpage.h2': 'Progressive section reveals with ScrollReveal',
  'project.landingpage.h3': 'Responsive music, movies, and gaming sections',
  'project.landingpage.alt': 'Pocket Script Landing Page screen',

  'project.currency.title': 'Currency Converter',
  'project.currency.summary':
    'Real-time currency converter fetching live exchange rates with in-memory base currency caching.',
  'project.currency.problem':
    'Avoid redundant network calls on rapid input changes while keeping exchange rates accurate.',
  'project.currency.role': 'Async API integration, in-memory cache, and DOM updates.',
  'project.currency.arch':
    'Async fetch against Open Exchange Rates API with a ratesCache dictionary keyed by base currency.',
  'project.currency.h1': 'External API consumption with HTTP status validation',
  'project.currency.h2': 'In-memory rate caching per base currency',
  'project.currency.h3': 'Dynamic currency selectors and instant DOM updates',

  'project.weather.title': 'Weather Lookup',
  'project.weather.summary':
    'City weather lookup displaying temperature, conditions, humidity, wind speed, and country flag.',
  'project.weather.problem':
    'Chain geocoding and forecast public APIs cleanly with clear error handling.',
  'project.weather.role': 'Async/await request flow, invalid-city handling, and DOM rendering.',
  'project.weather.arch':
    'Resolves city coordinates via geocoding API, then fetches live Open-Meteo weather metrics.',
  'project.weather.h1': 'Chained geocoding and forecast requests with async/await',
  'project.weather.h2': 'Explicit handling of network and not-found errors',
  'project.weather.h3': 'Enter-key search support and scannable metric readout',
  'project.weather.alt': 'Weather Lookup screen with city search and capital shortcuts',

  'project.dashboard.title': 'Series Dashboard',
  'project.dashboard.summary': 'Dashboard with a bar chart comparing series popularity, with a genre filter and sort selector.',
  'project.dashboard.problem': 'Turn a series dataset into a comparable visualization where users can slice by genre and reorder the results.',
  'project.dashboard.role': 'Data structuring, filter and sort logic, and dynamic chart updates on every selection.',
  'project.dashboard.arch': 'Series data is filtered by the selected genre, sorted by the chosen criterion, and then redrawn in the bar chart.',
  'project.dashboard.h1': 'Bar chart dynamically updated from the filters',
  'project.dashboard.h2': 'Genre filter and sort-criterion selector',
  'project.dashboard.h3': 'Interface with a navigation bar and a full-width chart area',
  'project.dashboard.alt': 'Series Dashboard bar chart with genre and sorting filters',

  'project.googleClone.title': 'Google Homepage Clone',
  'project.googleClone.summary':
    'Faithful search homepage recreation with live query redirect, Enter support, and voice search overlay.',
  'project.googleClone.problem':
    'Practice pixel-accurate alignment and keyboard search interactions in plain CSS and JS.',
  'project.googleClone.role': 'Semantic markup, layout styling, and search event handling.',
  'project.googleClone.arch':
    'Captures search input to trigger real query navigation plus a simulated voice-input modal.',
  'project.googleClone.h1': 'Working search redirect on Enter key or button click',
  'project.googleClone.h2': 'Dedicated voice search simulation overlay',
  'project.googleClone.h3': 'Accurate spacing and responsive alignment',
  'project.googleClone.alt': 'Google Homepage Clone screen',

  'project.photography.title': 'Photography Site',
  'project.photography.summary':
    'Photography showcase featuring a responsive grid gallery and anchor-based section navigation.',
  'project.photography.problem':
    'Balance varied photo aspect ratios while preserving clean visual rhythm and navigation.',
  'project.photography.role': 'Gallery grid implementation and responsive CSS styling.',
  'project.photography.arch': 'Static multi-section page with smooth anchor links and fluid grid.',
  'project.photography.h1': 'Responsive gallery powered by local image assets',
  'project.photography.h2': 'Direct anchor navigation across sections',
  'project.photography.h3': 'Consistent layout adaptation from mobile to desktop',
  'project.photography.alt': 'Photography Site screen',

  'project.blog.title': 'Blog Site',
  'project.blog.summary':
    'Editorial blog layout with post listings, featured stories, and a dedicated dark mode variant.',
  'project.blog.problem':
    'Design comfortable article reading hierarchies and test an alternate dark theme stylesheet.',
  'project.blog.role': 'Semantic HTML structure, typography scale, and dark mode variant.',
  'project.blog.arch': 'Separate stylesheets showcasing light and dark editorial layouts.',
  'project.blog.h1': 'Editorial organization of posts, categories, and author info',
  'project.blog.h2': 'Dedicated dark_mode variant included in the live demo',
  'project.blog.h3': 'Clean HTML, CSS, and JavaScript foundation',
  'project.blog.alt': 'Blog Site screen',

  'project.profileCard.title': 'Responsive Profile Card',
  'project.profileCard.summary':
    'Personal profile card component built with semantic HTML and Flexbox responsiveness.',
  'project.profileCard.problem':
    'Master Flexbox alignment and CSS breakpoints without relying on utility frameworks.',
  'project.profileCard.role': 'Complete HTML5 and CSS3 implementation.',
  'project.profileCard.arch': 'Single centered card switching orientation across breakpoints.',
  'project.profileCard.h1': 'Precise element alignment and spacing with Flexbox',
  'project.profileCard.h2': 'Adaptive vertical-to-horizontal layout via media queries',
  'project.profileCard.h3': 'Clean semantic markup',
  'project.profileCard.alt': 'Responsive Profile Card screen',

  // Tags
  'tag.react': 'React',
  'tag.typescript': 'TypeScript',
  'tag.tailwind': 'Tailwind CSS',
  'tag.js': 'JavaScript',
  'tag.html': 'HTML',
  'tag.css': 'CSS',
  'tag.scss': 'SCSS',
  'tag.firebase': 'Firebase / Firestore',
  'tag.qrcode': 'QR Code',
  'tag.api': 'REST API',
  'tag.async': 'async/await',
  'tag.dom': 'DOM',
  'tag.responsive': 'Responsive',
  'tag.python': 'Python',
  'tag.fastapi': 'FastAPI',
  'tag.postgres': 'PostgreSQL',
  'tag.supabase': 'Supabase',
  'tag.security': 'Web security',
  'tag.pgvector': 'pgvector',
  'tag.llm': 'LLM',
  'tag.rag': 'RAG',
  'tag.nodejs': 'Node.js',
  'tag.trpc': 'tRPC',
  'tag.drizzle': 'Drizzle ORM',
  'tag.docker': 'Docker',
  'tag.polars': 'Polars',
  'tag.duckdb': 'DuckDB',
  'tag.svg': 'SVG Charts',
  'tag.a11y': 'Accessibility',
  'tag.i18n': 'i18n',
  'tag.audio': 'Audio API',
  'tag.darkMode': 'Dark mode',
  'tag.java': 'Java',
  'tag.springBoot': 'Spring Boot',
  'tag.openfeign': 'OpenFeign',
  'tag.designPatterns': 'Design Patterns',
  'tag.swagger': 'Swagger',
  'tag.springAi': 'Spring AI',
  'tag.voice': 'Voice',
  'tag.functionCalling': 'Function Calling',
  'tag.nextjs': 'Next.js',
  'tag.prisma': 'Prisma',
  'tag.genai': 'Generative AI',
  'tag.ats': 'ATS',
  'tag.saas': 'SaaS',

  // Services
  'services.page.title': 'Services & tailored builds',
  'services.audienceLabel': 'Best suited for',
  'services.deliverablesLabel': 'What you get',
  'services.timelineLabel': 'Typical timeline',
  'services.startingFromLabel': 'Starting at R$',
  'services.examplesLabel': 'Related work',
  'services.offer.web.title': 'Custom websites & landing pages',
  'services.offer.web.for':
    'Professionals, studios, and businesses needing a fast, clear web presence tailored to their brand — not a cookie-cutter template.',
  'services.offer.web.timeline': '1–2 weeks',
  'services.offer.web.d1': 'Mobile-first, accessible design tuned for clarity and speed',
  'services.offer.web.d2': 'Technical SEO foundations and bilingual (PT/EN) support if needed',
  'services.offer.web.d3': 'Clean React/TypeScript or static code ready to scale',
  'services.offer.systems.title': 'Web systems & data dashboards',
  'services.offer.systems.for':
    'Teams currently relying on manual spreadsheets that need centralized records, inventory, bookings, or metrics.',
  'services.offer.systems.timeline': '3–6 weeks',
  'services.offer.systems.d1': 'Relational (SQL) or real-time (Firestore) database modeling',
  'services.offer.systems.d2': 'Secure APIs, authentication, and role-based permissions',
  'services.offer.systems.d3': 'Clear dashboards with filters, exports, and actionable metrics',
  'services.offer.ai.title': 'AI automations & assistants',
  'services.offer.ai.for':
    'Support or backoffice teams looking to cut repetitive work in ticket triage and conversational flows.',
  'services.offer.ai.timeline': '3–6 weeks',
  'services.offer.ai.d1': 'Chatbot flow design and curation grounded in real conversation metrics',
  'services.offer.ai.d2': 'Integrations connecting forms, email, internal APIs, and LLMs',
  'services.offer.ai.d3': 'Clear human-review safeguards to keep automated outputs reliable',

  'services.process.title': 'How we work together',
  'services.process.subtitle': 'Simple, predictable steps from first conversation to launch.',
  'services.process.s1.title': 'Discovery & diagnosis',
  'services.process.s1.desc':
    'We map the real problem, end users, and existing tools before picking the tech stack.',
  'services.process.s2.title': 'Clear proposal & scope',
  'services.process.s2.desc':
    'Fixed milestones, timeline, and planned architecture laid out transparently upfront.',
  'services.process.s3.title': 'Short iterative builds',
  'services.process.s3.desc':
    'You review live progress in the browser early so adjustments stay fast and cheap.',
  'services.process.s4.title': 'Launch, code & handoff',
  'services.process.s4.desc':
    'Production deploy, essential docs, and an agreed post-launch support window.',

  'services.faq.title': 'Frequently asked questions',
  'services.faq.q1.q': 'How do pricing and timelines work?',
  'services.faq.q1.a':
    'Scope drives the timeline: a focused landing page takes 1–2 weeks; systems with databases or integrations usually take 3–6 weeks across clear milestones.',
  'services.faq.q2.q': 'Do I own the source code after delivery?',
  'services.faq.q2.a':
    'Yes. The documented repository is delivered to your GitHub account with deployment guidance and zero vendor lock-in.',
  'services.faq.q3.q': 'Do you maintain or improve existing systems?',
  'services.faq.q3.a':
    'Yes — especially React/TypeScript front-ends, REST integrations, SQL/Firestore databases, and support flow optimizations.',
  'services.faq.q4.q': 'How do we get started?',
  'services.faq.q4.a':
    'Send a short summary via the Contact page or email. I reply within 1 business day with focused questions or a quick call slot.',
  'services.cta.title': 'Ready to bring a project to life?',
  'services.cta.button': 'Request a quote',

  // About & Background
  'about.page.title': 'About & background',
  'about.bio.title': 'Behind the code',
  'about.bio.p1':
    'I am Yuri Cardoso, an early-career full-stack developer. At IPREDE, in a UFC outreach project, I build Node.js back-end features with Firebase, validate routes in Postman, work through pull requests, and document the requirements and the back end.',
  'about.bio.p2':
    'I also work at Lanlink as a Chatbot Curation Assistant: I review real conversations, tune flows, and track service metrics. It gives me a practical view of where web, data, and AI meet.',
  'about.bio.p3':
    'I study Digital Systems and Media at UFC and hold an IT Technician degree from IFCE. My projects use TypeScript, React, Node.js, Python, and SQL.',
  'about.photoAlt': 'Profile photo of Yuri Cardoso',
  'about.facts.locationLabel': 'Base & work style',
  'about.facts.locationValue': 'Fortaleza, Brazil · On-site, hybrid, or remote',
  'about.facts.availabilityLabel': 'Availability',
  'about.facts.languagesLabel': 'Languages',
  'about.facts.languages.pt': 'Portuguese (Native)',
  'about.facts.languages.en': 'English (Advanced)',
  'about.facts.languages.esfr': 'Spanish & French (Basic)',
  'about.facts.focusLabel': 'Current focus',
  'about.facts.focusValue': 'Full-Stack Web + Applied AI & Data',
  'about.timeline.title': 'Experience & education',
  'about.timeline.kind.work': 'Experience',
  'about.timeline.kind.education': 'Education',
  'experience.badge.current': 'Current',
  'about.certifications.title': 'Certifications & training',
  'about.events.title': 'Community & events',

  // Real Experiences, Education, Certificates & Event
  'experience.iprede.role': 'Back-end Developer · PREX Volunteer Fellow',
  'experience.iprede.period': 'Aug 2026 – Present',
  'experience.iprede.description': 'Building back-end features in JavaScript/Node.js integrated with Firebase (NoSQL), validating routes with Postman, and keeping code quality with ESLint in a Git/GitHub Pull Request workflow. I also write the functional and non-functional requirements and the back-end technical documentation.',
  'experience.assistant.role': 'Chatbot Curation Assistant',
  'experience.assistant.period': 'May 2025 – Present',
  'experience.assistant.description':
    'Dialogue curation, conversational flow tuning, performance metrics analysis, and cross-team collaboration to improve customer experience.',
  'experience.helpdesk.role': 'IT User Support Technician (Helpdesk)',
  'experience.helpdesk.period': 'Jun 2024 – May 2025',
  'experience.helpdesk.description':
    'Technical user support, hardware and software incident troubleshooting, ticket follow-up, and IT service best practices.',
  'experience.apprentice.role': 'IT Young Apprentice',
  'experience.apprentice.period': 'Feb 2023 – May 2024',
  'experience.apprentice.description':
    'Internal IT support routines, equipment maintenance, staff assistance, and technology infrastructure organization.',
  'education.degree.period': '2024 – Present',
  'education.degree.course': "Bachelor's in Digital Systems and Media",
  'education.technical.period': '2019 – 2023',
  'education.technical.course': 'Technical Diploma in Information Technology',

  'certificate.database': 'Databases',
  'certificate.networks': 'Networking',
  'certificate.ai': 'AI & Chatbots',
  'certificate.support': 'Support & infrastructure',
  'certificate.oracle.name': 'Complete Oracle Database 2026: SQL + PL/SQL + Data Modeling',
  'certificate.linux.name': 'Learn Everything About Linux: Complete and Updated (2026)',
  'certificate.blip.name': 'Building Chatbots with the BLIP Platform',
  'certificate.genai.name': 'Generative AI Online Course – 3.0',
  'certificate.itil.name': 'IT Service Management Best Practices Library (ITSM) v3 (ITIL v3)',
  'certificate.itil.provider': 'Certification / Training',
  'certificate.networks.name': 'The Bits and Bytes of Computer Networking',
  'certificate.support.name': 'Technical Support Fundamentals',
  'certificate.apprentice.name': 'CIEE Young Apprentice Program',
  'event.apple.name': 'Cocoa Heads Fortaleza',
  'event.apple.description': 'Community for Apple platform developers',

  // Contact
  'contact.page.title': 'Contact',
  'contact.direct.title': 'Direct channels',
  'contact.direct.alternatives': 'Quick alternatives:',
  'contact.direct.timezone': 'Timezone: Brasília (BRT, UTC-3)',
  'contact.direct.response': 'Typical reply within 1 business day.',
  'testimonials.title': 'Testimonials',
  'testimonials.subtitle': 'Feedback from people I have worked or built projects with.',
  'contact.form.title': 'Send a message',
  'contact.form.name': 'Your name',
  'contact.form.namePlaceholder': 'e.g. Alex Morgan',
  'contact.form.company': 'Company or context (optional)',
  'contact.form.companyPlaceholder': 'e.g. Acme Corp or Personal project',
  'contact.form.timeline': 'Target timeline (optional)',
  'contact.form.timelinePlaceholder': 'e.g. Next month, flexible',
  'contact.form.message': 'Message',
  'contact.form.messagePlaceholder':
    'Briefly share the goal, context, or details about the role/project...',

  // Footer
  'footer.tagline': 'Built with React, TypeScript, and attention to detail.',
  'footer.rights': 'All rights reserved.',
} satisfies Record<keyof typeof ptBR, string>;
````

## File: src/i18n/pt-BR.ts
````typescript
export const ptBR = {
  // Navegação e controles globais
  'skip.content': 'Pular para o conteúdo principal',
  'nav.main': 'Navegação principal',
  'nav.home': 'Início',
  'nav.projects': 'Projetos',
  'nav.services': 'Serviços',
  'nav.about': 'Sobre',
  'nav.contact': 'Contato',
  'nav.openMenu': 'Abrir menu',
  'theme.toLight': 'Ativar modo claro',
  'theme.toDark': 'Ativar modo escuro',
  'theme.lightLabel': 'Claro',
  'theme.darkLabel': 'Escuro',
  'language.selector': 'Selecionar idioma',
  'language.pt': 'PT',
  'language.en': 'EN',
  'language.ptFull': 'Português (Brasil)',
  'language.enFull': 'English (US)',
  'command.trigger': 'Buscar',
  'command.shortcut': 'Ctrl+K',
  'command.placeholder': 'Ir para página, projeto ou ação...',
  'command.empty': 'Nenhum resultado encontrado.',
  'command.group.pages': 'Páginas',
  'command.group.projects': 'Projetos',
  'command.group.actions': 'Ações rápidas',
  'command.action.toggleTheme': 'Alternar tema claro/escuro',
  'command.action.toggleLang': 'Mudar idioma para Inglês (EN-US)',
  'command.action.toggleAudience': 'Alternar modo de visualização',
  'command.action.copyEmail': 'Copiar e-mail (yu.cardoso10@gmail.com)',
  'command.action.downloadCv': 'Baixar currículo (PDF)',

  // Seletor de público
  'audience.label': 'Modo de visualização',
  'audience.companies': 'Empresas & recrutadores',
  'audience.companies.short': 'Empresas',
  'audience.freelance': 'Projetos & freelance',
  'audience.freelance.short': 'Freelance',

  // Meta e utilitários
  'error.title': 'Algo deu errado',
  'error.description': 'Ocorreu um erro inesperado ao exibir esta página.',
  'error.reload': 'Recarregar página',
  'availability.status': 'Aberto a vagas CLT e projetos freelance',
  'resume.download': 'Baixar currículo (PDF)',
  'social.email': 'E-mail',
  'social.copied': 'E-mail copiado',
  'social.copyEmail': 'Copiar e-mail',

  // Hero & Esquema Vivo
  'hero.headline.companies':
    'Desenvolvedor full-stack: Node.js, TypeScript e React.',
  'hero.headline.freelance':
    'Sites, sistemas web e automações pensados para resolver um problema real do seu negócio.',
  'hero.sub.companies':
    'Hoje desenvolvo back-end em Node.js no IPREDE, num projeto de extensão da UFC, e faço curadoria de chatbot na Lanlink.',
  'hero.sub.freelance':
    'Da interface clara ao banco de dados estruturado, entrego aplicações rápidas, painéis de métricas e fluxos automatizados com foco em clareza técnica e manutenção simples.',
  'hero.cta.primary.companies': 'Ver projetos',
  'hero.cta.secondary.companies': 'Baixar currículo (PDF)',
  'hero.cta.primary.freelance': 'Pedir orçamento',
  'hero.cta.secondary.freelance': 'Ver serviços',

  'schematic.title': 'Esquema vivo',
  'schematic.hint': 'Clique em um nó para ver o contexto',
  'schematic.node.interface.companies': 'Interface',
  'schematic.node.interface.freelance': 'Seu site',
  'schematic.node.interface.detail.companies':
    'React, TypeScript e Tailwind CSS com acessibilidade, responsividade e tema claro/escuro.',
  'schematic.node.interface.detail.freelance':
    'Páginas rápidas, acessíveis e adaptadas do celular ao desktop para converter visitantes.',
  'schematic.node.api.companies': 'API & Regras',
  'schematic.node.api.freelance': 'Seu sistema',
  'schematic.node.api.detail.companies':
    'Node.js, TypeScript e Python estruturando autenticação, validações e integrações REST.',
  'schematic.node.api.detail.freelance':
    'Sistemas sob medida com cadastro, controle de acesso, reservas e integrações externas.',
  'schematic.node.data.companies': 'Dados & SQL',
  'schematic.node.data.freelance': 'Seus dados',
  'schematic.node.data.detail.companies':
    'Modelagem relacional e NoSQL com Oracle SQL, PostgreSQL e Firebase Firestore em tempo real.',
  'schematic.node.data.detail.freelance':
    'Painéis de métricas, relatórios organizados e bancos confiáveis para decidir com clareza.',
  'schematic.node.ai.companies': 'IA & Automação',
  'schematic.node.ai.freelance': 'Automação',
  'schematic.node.ai.detail.companies':
    'Experiência prática em curadoria de chatbots (BLIP), análise de intenções e fluxos com LLMs.',
  'schematic.node.ai.detail.freelance':
    'Assistentes virtuais, triagem automática de atendimento e fluxos que reduzem trabalho manual.',
  'schematic.viewRelated': 'Ver projetos relacionados',
  'schematic.viewServices': 'Ver como funciona',

  // Home seções
  'home.featured.title': 'Estudos de caso e plantas técnicas',
  'home.featured.all': 'Explorar todos os projetos',
  'home.stack.title': 'Stack por contexto prático',
  'project.portfolio.alt': 'Página inicial do portfólio de Yuri Cardoso',
  'home.tools.title.lead': 'Ferramentas que',
  'home.tools.title.highlight': 'utilizo',
  'home.tools.aria': 'Ferramentas e tecnologias que utilizo',
  'home.trajectory.title': 'Trajetória resumida',
  'home.trajectory.more': 'Ver trajetória completa e certificados',
  'home.services.title': 'Como posso ajudar no seu projeto',
  'home.services.all': 'Ver detalhes e processo',
  'home.contact.title': 'Vamos conversar',
  'home.contact.subtitle.companies': 'Estou aberto a vagas CLT como desenvolvedor full-stack ou back-end júnior.',
  'home.contact.subtitle.freelance':
    'Tem uma ideia de site, sistema interno ou automação? Me conte o contexto para avaliarmos o melhor caminho.',
  'home.contact.cta': 'Ir para contato',

  // Stack
  'stack.group.web': 'Core Web & Front-end',
  'stack.group.backend': 'Back-end & Dados',
  'stack.group.ai': 'IA, Automação & Ferramentas',
  'stack.group.learning': 'Em aprofundamento',
  'stack.item.react.context': 'Componentização e SPAs · Portfólio v2',
  'stack.item.typescript.context': 'Tipagem estrita e hooks · Portfólio v2',
  'stack.item.htmlcss.context': 'Semântica, Flexbox, SCSS · Mandacaru & Demos',
  'stack.item.tailwind.context': 'Design tokens semânticos · Portfólio v2',
  'stack.item.javascript.context': 'DOM, fetch async-await · Estoque & APIs',
  'stack.item.nodejs.context': 'APIs REST e integrações · Estudos & SaaS',
  'stack.item.firebase.context': 'Firestore em tempo real · Sistema de Estoque',
  'stack.item.sql.context': 'Oracle SQL, PL/SQL e PostgreSQL · Modelagem',
  'stack.item.python.context': 'Automação e manipulação de dados · Estudos',
  'stack.item.chatbot.context': 'Curadoria de fluxos e métricas · Lanlink / BLIP',
  'stack.item.genai.context': 'IA Generativa e prompts · Certificação IEL 3.0',
  'stack.item.git.context': 'CI/CD com GitHub Actions e Vitest · Portfólio',
  'stack.item.linux.context': 'Ambiente CLI e suporte técnico · IFCE & ITIL',
  'stack.item.llmrag.context': 'Embeddings, pgvector e agentes · Curadoria Copilot',
  'stack.item.dataeng.context': 'Pipelines com Polars e DuckDB · Pulso Fortaleza',
  'stack.item.trpc.context': 'Arquitetura multi-tenant tipada · Almoxarifado SaaS',
  'stack.item.nextjs.context': 'App Router, API routes e Prisma ORM · Portfólio & CurrículoIA',
  'stack.item.javaspring.context': 'APIs REST, OpenFeign, Spring AI e Flyway · ViaCEP & BudgetAI',
  'stack.filterHint': 'Filtrar projetos',

  // Projetos - página, filtros, drawer
  'projects.page.title': 'Projetos e laboratório',
  'projects.filter.category': 'Filtrar por categoria',
  'projects.filter.status': 'Filtrar por status',
  'projects.filter.all': 'Todos',
  'projects.filter.cat.web': 'Web Full-Stack',
  'projects.filter.cat.ai': 'IA & Automação',
  'projects.filter.cat.data': 'Dados',
  'projects.filter.cat.interactive': 'Interativos & Games',
  'projects.filter.status.all': 'Todos os status',
  'projects.filter.status.published': 'Publicados',
  'projects.filter.status.comingSoon': 'Em breve',
  'projects.filter.activeTech': 'Tecnologia:',
  'projects.filter.clearTech': 'Limpar filtro de tecnologia',
  'projects.filter.reset': 'Limpar filtros',
  'projects.filter.aiUsage': 'Filtrar por uso de IA',
  'projects.filter.ai.all': 'Qualquer método',
  'projects.aiUsage.label': 'Como foi desenvolvido',
  'projects.aiUsage.manual': 'Feito manualmente',
  'projects.aiUsage.assisted': 'Com apoio de IA',
  'projects.aiUsage.ai-led': 'Majoritariamente com IA',
  'projects.aiUsage.manual.desc': 'Código escrito integralmente, sem uso de ferramentas de IA.',
  'projects.aiUsage.assisted.desc': 'Código escrito manualmente, com a IA como apoio pontual para consultas e revisões. Tenho domínio quase pleno de todo o código.',
  'projects.aiUsage.ai-led.desc': 'Código gerado majoritariamente com agentes de IA sob orientação. Conheço a arquitetura, entendo o que foi feito e sei como modificar quando necessário.',
  'projects.empty': 'Nenhum projeto encontrado para esta combinação de filtros.',
  'projects.section.featured': 'Projetos finalizados',
  'projects.section.inProgress': 'Em construção',
  'projects.section.inProgressSubtitle':
    'Plantas conceituais e arquiteturas em especificação — ainda sem código publicado.',
  'projects.section.lab': 'Laboratório e demos interativos',
  'projects.section.labSubtitle':
    'Seleção com os principais experimentos interativos no navegador.',
  'projects.lab.featured': 'Principais',
  'projects.lab.all': 'Todos',
  'projects.status.published': 'Publicado',
  'projects.status.comingSoon': 'Em breve',
  'projects.tier.caseStudy': 'Estudo de caso',
  'projects.tier.concept': 'Planta técnica',
  'projects.tier.lab': 'Demo interativo',
  'projects.action.details': 'Detalhes',
  'projects.action.demo': 'Testar no navegador',
  'projects.action.code': 'Ver código',
  'projects.drawer.problem': 'Problema e contexto',
  'projects.drawer.proposal': 'Proposta planejada',
  'projects.drawer.role': 'Meu papel',
  'projects.drawer.architecture': 'Arquitetura',
  'projects.drawer.highlights': 'Destaques técnicos',
  'projects.drawer.results': 'Resultados',
  'projects.drawer.stack': 'Stack e tags',
  'projects.drawer.comingSoonNotice':
    'Projeto conceitual em fase de especificação — sem código publicado ainda. Abaixo estão a arquitetura e a stack previstas.',
  'projects.drawer.discussIdea': 'Conversar sobre este projeto',

  // Projetos individuais (14 reais + 4 conceituais)
  'project.stock.title': 'Sistema de Estoque',
  'project.stock.summary':
    'Controle de estoque em tempo real com reserva por projeto e leitura de QR Code pela câmera.',
  'project.stock.problem':
    'Desenvolvido na disciplina de Projeto Integrado (UFC) para o Instituto Robótica Sustentável gerenciar materiais compartilhados entre oficinas e projetos sem planilhas manuais.',
  'project.stock.role':
    'Responsável pelo back-end serverless, modelagem e sincronização em tempo real no Firebase Firestore, além de apoio no front-end.',
  'project.stock.arch':
    'Interface web conectada diretamente ao Firestore com escuta reativa de saldos, geração de etiquetas QR e baixa automática por reserva.',
  'project.stock.h1': 'Modelagem de coleções e sincronização em tempo real com Firestore',
  'project.stock.h2': 'Geração de etiquetas e leitura de QR Code pela câmera do dispositivo',
  'project.stock.h3': 'Reserva vinculada a projetos com devolução automática ao estoque',
  'project.stock.alt': 'Tela do Sistema de Estoque',

  'project.portfolio.title': 'Portfólio Pessoal (v2)',
  'project.portfolio.summary': 'Aplicação Next.js + React + TypeScript bilíngue, com tema claro/escuro sem FOUC, paleta de comandos, vitrine filtrável e assistente de IA.',
  'project.portfolio.problem':
    'Apresentar perfil full-stack em expansão para IA e dados de forma clara tanto para recrutadores quanto para clientes freelance, sem depender de templates pesados.',
  'project.portfolio.role': 'Arquitetura de informação, design system com tokens CSS semânticos, animações com Motion, formulário de contato com Server Actions e assistente de IA integrado ao Gemini.',
  'project.portfolio.arch': 'Aplicação Next.js (App Router) com rotas por página, componentes React tipados com TypeScript strict, Tailwind CSS v4, rota de API para o assistente de IA, validação com Zod e testes com Vitest.',
  'project.portfolio.h1': 'Sistema de temas claro/escuro com tokens semânticos e script anti-FOUC',
  'project.portfolio.h2': 'Internacionalização PT-BR/EN-US com paridade de chaves checada pelo TypeScript',
  'project.portfolio.h3': 'Seletor de público adaptativo e paleta de comandos via Ctrl+K',

  'project.mandacaru.title': 'Mandacaru Games',
  'project.mandacaru.summary':
    'Interface completa para produtora fictícia de jogos com vitrine, busca de CEP e listagem paginada.',
  'project.mandacaru.problem':
    'Aplicar fundamentos de Design de Interfaces Gráficas (UFC) em um fluxo completo de múltiplos formulários e navegação coerente.',
  'project.mandacaru.role':
    'Desenvolvimento completo das três telas, validações em tempo real, integração de consulta de CEP e upload de avatar.',
  'project.mandacaru.arch':
    'Páginas HTML/CSS/JS modulares consumindo API de CEP via fetch e manipulando estado local de paginação e validação.',
  'project.mandacaru.h1': 'Vitrine responsiva de catálogo com foco em hierarquia visual',
  'project.mandacaru.h2': 'Formulário com validação instantânea, preenchimento por CEP e preview de foto',
  'project.mandacaru.h3': 'Listagem paginada de usuários com filtragem no cliente',
  'project.mandacaru.alt': 'Tela do Mandacaru Games',
  'project.diffusion.title': 'Projeto Diffusion',
  'project.diffusion.summary': 'Portal web (SPA) de aulas e atividades de inglês, com acesso separado para alunos e professores e gestão de turmas, atividades e notas.',
  'project.diffusion.problem': 'Centralizar aulas, entregas e notas em uma aplicação segura, com integridade dos dados e controle de acesso entre professores e alunos.',
  'project.diffusion.role': 'Projeto pessoal de ponta a ponta: modelagem do banco, regras de negócio, segurança e interface, com fluxos assistidos por agentes de IA para acelerar entregas e validações técnicas.',
  'project.diffusion.arch': 'SPA responsiva conectada ao Supabase (PostgreSQL) com migrações SQL versionadas, RPCs, índices de desempenho e sincronização multi-aba via outbox.',
  'project.diffusion.h1': 'Banco relacional no Supabase com migrações versionadas, RPCs e integridade de notas',
  'project.diffusion.h2': 'Segurança com CSP, SRI (sha384), hashing de tokens, sistema de convites e rate-limit por IP',
  'project.diffusion.h3': 'Sincronização multi-aba (outbox) e índices de desempenho',
  'project.diffusion.alt': 'Tela de login do Diffusion com acesso do aluno e do professor',

  'project.viacep.title': 'API de Clientes com ViaCEP',
  'project.viacep.summary':
    'API REST em Spring Boot para cadastro de clientes com endereço preenchido automaticamente pelo CEP via ViaCEP e fallback para BrasilAPI.',
  'project.viacep.problem':
    'Evitar erros de digitação em endereços e manter o cadastro operando normalmente quando um provedor externo de CEP fica indisponível.',
  'project.viacep.role':
    'Arquitetura e implementação da API em Java/Spring Boot, cadeia de provedores com fallback, documentação OpenAPI, testes, Docker e interface estática em /static.',
  'project.viacep.arch':
    'Controllers REST acionam ClienteService e EnderecoResolver (cache local em banco), delegando ao CepProviderChain (Strategy configurável via cep.providers=viacep,brasilapi) com clientes OpenFeign e front-end estático (HTML/CSS/JS com tema claro/escuro) em /static.',
  'project.viacep.h1':
    'Design Patterns aplicados: Strategy (provedores de CEP), Facade, Proxy e Singleton',
  'project.viacep.h2':
    'Erros padronizados com ProblemDetail (RFC 7807), Bean Validation e OpenAPI/Swagger com exemplos de 400, 404 e 502',
  'project.viacep.h3':
    'Cache de CEP com tratamento de condição de corrida, testes unitários e de integração, cobertura JaCoCo, CI no GitHub Actions e Docker',
  'project.viacep.alt':
    'Interface web da API de Clientes com formulário de cadastro por CEP, pré-visualização de endereço e tabela de clientes',

  'project.budgetai.title': 'API Inteligente de Orçamento (BudgetAI)',
  'project.budgetai.summary':
    'Controle financeiro pessoal com assistente de IA que consulta saldo e registra receitas e despesas por texto ou voz.',
  'project.budgetai.problem':
    'Registrar gastos no dia a dia dá trabalho; com o assistente, basta falar ou digitar comandos naturais como "Registre um Uber de R$ 25".',
  'project.budgetai.role':
    'Desenvolvimento full-stack da API Spring Boot com Spring AI (function calling, voz e memória de conversa), migrations Flyway, testes e dashboard em React + TypeScript.',
  'project.budgetai.arch':
    'Front-end React + Vite (dashboard com Recharts) integrado à API Spring Boot e ao BudgetAssistantService com tool calling (TransactionTools), memória de conversa e banco versionado com migrations Flyway (perfil PostgreSQL disponível).',
  'project.budgetai.h1':
    'Assistente com function calling (TransactionTools) para consultas e lançamentos reais, com memória por conversa',
  'project.budgetai.h2':
    'Comandos por voz com gravação no navegador (MediaRecorder), transcrição (speech-to-text) e resposta falada (text-to-speech)',
  'project.budgetai.h3':
    'Dashboard de receitas, despesas e saldo com gráficos por categoria/mês, filtros de período, rate limit na IA e testes com CI',
  'project.budgetai.alt':
    'Dashboard escuro do BudgetAI com resumo financeiro, gráficos e assistente de IA',

  'project.curriculoia.title': 'CurrículoIA (ATS Checker)',
  'project.curriculoia.summary':
    'SaaS que compara currículo e descrição da vaga, gera nota de compatibilidade ATS e cria cartas de apresentação com IA.',
  'project.curriculoia.problem':
    'Candidatos são eliminados por filtros ATS sem saber quais palavras-chave e competências estão faltando no currículo.',
  'project.curriculoia.role':
    'Desenvolvimento full-stack em Next.js App Router, camada de análise por IA com fallback heurístico, modelagem Prisma, autenticação por sessão, planos e testes.',
  'project.curriculoia.arch':
    'Next.js App Router (rotas /api/analyze, /api/cover-letter e /api/plan) com prompts dedicados e fallback heurístico, Prisma ORM (SQLite em dev e PostgreSQL em produção) e autenticação por sessão com middleware.',
  'project.curriculoia.h1':
    'Análise com nota (gauge), pontos fortes e fracos, palavras-chave ausentes copiáveis, sugestões e histórico pesquisável',
  'project.curriculoia.h2':
    'Planos FREE/PRO com controle de uso e limite de 5 cartas de apresentação por análise',
  'project.curriculoia.h3':
    'Autenticação própria, tema claro/escuro, estados de loading/erro/not-found, impressão da análise e testes com Vitest',
  'project.curriculoia.alt':
    'Página inicial do CurrículoIA com prévia de diagnóstico ATS, pontuação de aderência e palavras-chave ausentes',

  // 4 projetos conceituais (todos 'coming-soon')
  'project.copilot.title': 'Curadoria Copilot',
  'project.copilot.summary':
    'Análise de logs de chatbot para agrupar intenções com falha, sugerir ajustes de fluxo com LLM e medir impacto.',
  'project.copilot.problem':
    'Equipes de curadoria perdem horas lendo transcrições soltas para descobrir onde o bot perde o usuário. Este conceito automatiza o diagnóstico a partir da minha vivência na Lanlink.',
  'project.copilot.role':
    'Arquitetura planejada de ponta a ponta: ingestão de conversas, clusterização semântica e painel de revisão humana.',
  'project.copilot.arch':
    'API em FastAPI ingere logs, gera embeddings armazenados em PostgreSQL com pgvector, agrupa quedas de retenção e propõe revisões com LLM.',
  'project.copilot.h1': 'Pipeline de embeddings para identificar intenções não cobertas pelo fluxo',
  'project.copilot.h2': 'Sugestão assistida de respostas mantendo aprovação humana obrigatória',
  'project.copilot.h3': 'Comparativo antes/depois de taxa de retenção e transbordo por nó',

  'project.helpdesk.title': 'Triagem IA para Helpdesk',
  'project.helpdesk.summary':
    'Agente de triagem que classifica chamados, define prioridade e rascunha respostas com RAG na base interna.',
  'project.helpdesk.problem':
    'No suporte técnico N1/N2, grande parte do tempo vai para categorizar tickets repetidos e buscar procedimentos espalhados em wikis.',
  'project.helpdesk.role':
    'Desenho do orquestrador de eventos em Node.js/TypeScript integrado a filas e recuperação contextual (RAG).',
  'project.helpdesk.arch':
    'Webhooks recebem novos chamados, enfileiram processamento assíncrono, consultam documentação indexada no PostgreSQL e devolvem tag, prioridade e rascunho.',
  'project.helpdesk.h1': 'Classificação automática por urgência e categoria usando saída estruturada',
  'project.helpdesk.h2': 'Busca RAG sobre manuais internos com citação da fonte utilizada',
  'project.helpdesk.h3': 'Logs auditáveis e fallback seguro quando a confiança for baixa',

  'project.pulso.title': 'Pulso Fortaleza',
  'project.pulso.summary':
    'Pipeline de dados abertos de mobilidade e clima de Fortaleza com ingestão agendada e gráficos interativos.',
  'project.pulso.problem':
    'Dados públicos municipais e meteorológicos costumam estar dispersos em CSVs ou endpoints brutos difíceis de comparar ao longo do tempo.',
  'project.pulso.role':
    'Modelagem analítica em Python, automação de coleta periódica e construção de visualizações leves em SVG no front-end.',
  'project.pulso.arch':
    'GitHub Actions executa scripts Polars em agenda diária, consolida séries em DuckDB/PostgreSQL e publica dados otimizados para o dashboard React.',
  'project.pulso.h1': 'Ingestão e limpeza automatizada com Polars sem custo de servidor dedicado',
  'project.pulso.h2': 'Armazenamento analítico colunar com agregações rápidas por bairro e horário',
  'project.pulso.h3': 'Gráficos responsivos em SVG puro respeitando tema claro/escuro',

  'project.saas.title': 'Almoxarifado SaaS',
  'project.saas.summary':
    'Evolução multi-tenant do Sistema de Estoque para laboratórios, ONGs e makerspaces com papéis e API tipada.',
  'project.saas.problem':
    'Expandir o sistema acadêmico da UFC para atender múltiplas instituições isoladas, com trilha de auditoria, permissões granulares e banco relacional robusto.',
  'project.saas.role':
    'Arquitetura full-stack em TypeScript compartilhado entre front-end React e API Fastify + tRPC sobre PostgreSQL.',
  'project.saas.arch':
    'Monorepo tipado com Drizzle ORM, isolamento por organização, autenticação baseada em sessões e containerização via Docker.',
  'project.saas.h1': 'Contrato ponta a ponta entre cliente e servidor com tRPC e Zod',
  'project.saas.h2': 'Controle de acesso baseado em papéis (admin, operador, solicitante)',
  'project.saas.h3': 'Histórico auditável de empréstimos, devoluções e etiquetas QR em lote',

  // Projetos de laboratório (11 reais restantes)
  'project.memoryGame.title': 'Jogo da Memória Pop',
  'project.memoryGame.summary':
    'Jogo da memória com cantores pop, login validado, cronômetro e partidas com pares sorteados.',
  'project.memoryGame.problem':
    'Praticar lógica de estado, embaralhamento dinâmico e persistência simples de sessão do jogador no navegador.',
  'project.memoryGame.role': 'Implementação completa em HTML, CSS e JavaScript vanilla.',
  'project.memoryGame.arch':
    'Tela de login com localStorage seguida de tabuleiro dinâmico com controle de virada, bloqueio temporário e cronômetro.',
  'project.memoryGame.h1': 'Login validado com persistência do nome do jogador',
  'project.memoryGame.h2': 'Sorteio e embaralhamento automático de cartas a cada partida',
  'project.memoryGame.h3': 'Cronômetro em tempo real e detecção de vitória',
  'project.memoryGame.alt': 'Tela do jogo da memória com cantores pop',

  'project.quiz.title': 'Quiz de Trilhas de Jogos',
  'project.quiz.summary':
    'Quiz musical interativo em que o jogador ouve trechos de trilhas sonoras e identifica o jogo.',
  'project.quiz.problem':
    'Explorar elementos de áudio HTML5 garantindo que apenas uma faixa toque por vez e calcular pontuação imediata.',
  'project.quiz.role': 'Criação do layout, controle de players de áudio e lógica de correção.',
  'project.quiz.arch':
    'Listeners coordenam pausa mútua entre tags <audio> enquanto o formulário valida respostas contra o gabarito.',
  'project.quiz.h1': 'Coordenação de múltiplos players para evitar sobreposição de áudio',
  'project.quiz.h2': 'Feedback visual imediato na seleção de alternativas',
  'project.quiz.h3': 'Correção instantânea com contagem de acertos',
  'project.quiz.alt': 'Tela do quiz musical de trilhas de jogos',

  'project.event.title': 'Página de Evento Musical (aespa)',
  'project.event.summary':
    'Página promocional de evento com cabeçalho fixo na rolagem, setores de ingresso e menu mobile.',
  'project.event.problem':
    'Construir uma landing page visualmente rica e adaptável a telas pequenas com navegação responsiva.',
  'project.event.role': 'Estruturação semântica, estilização responsiva e interações de menu.',
  'project.event.arch':
    'HTML/CSS com observação de scroll para fixar o cabeçalho e alternância de drawer de navegação no mobile.',
  'project.event.h1': 'Cabeçalho adaptativo ao scroll da página',
  'project.event.h2': 'Menu responsivo para dispositivos móveis',
  'project.event.h3': 'Seções de setores, preços e formulário de cadastro',
  'project.event.alt': 'Tela da página de evento musical',

  'project.landingpage.title': 'Landing page Pocket Script',
  'project.landingpage.summary':
    'Landing page temática da equipe Pocket Script organizada com SCSS modular e animações de entrada.',
  'project.landingpage.problem':
    'Organizar estilos de uma página longa em arquitetura SCSS escalável com parciais reutilizáveis.',
  'project.landingpage.role': 'Estruturação dos parciais SCSS, responsividade e animações.',
  'project.landingpage.arch':
    'Arquitetura SCSS separada em abstracts, base, components e layout compilada para CSS estático.',
  'project.landingpage.h1': 'Organização modular de SCSS em parciais',
  'project.landingpage.h2': 'Animações progressivas com ScrollReveal',
  'project.landingpage.h3': 'Seções responsivas de música, filmes e jogos',
  'project.landingpage.alt': 'Tela da landing page Pocket Script',

  'project.currency.title': 'Conversor de Moedas',
  'project.currency.summary':
    'Conversor em tempo real que consulta cotações cambiais via API e faz cache por moeda base.',
  'project.currency.problem':
    'Evitar requisições redundantes ao trocar valores rapidamente mantendo cotações atualizadas.',
  'project.currency.role': 'Integração assíncrona com API cambial, cache em memória e atualização do DOM.',
  'project.currency.arch':
    'Fetch assíncrono na Open Exchange Rates API com objeto ratesCache indexado pela moeda de origem.',
  'project.currency.h1': 'Consumo de API externa com fetch e tratamento de erros HTTP',
  'project.currency.h2': 'Cache em memória por moeda base para resposta imediata',
  'project.currency.h3': 'Atualização dinâmica das listas e valores no DOM',

  'project.weather.title': 'Consulta de Clima',
  'project.weather.summary':
    'Busca meteorológica por cidade exibindo temperatura, umidade, vento e bandeira do país.',
  'project.weather.problem':
    'Encadear duas APIs públicas (geocoding + previsão Open-Meteo) em uma interface simples e resiliente.',
  'project.weather.role': 'Fluxo async/await, tratamento de cidade não encontrada e renderização no DOM.',
  'project.weather.arch':
    'Primeiro busca coordenadas da cidade e, em seguida, consulta variáveis climáticas atuais na Open-Meteo.',
  'project.weather.h1': 'Encadeamento de geocoding e previsão com async/await',
  'project.weather.h2': 'Tratamento explícito de erros de rede e cidade inválida',
  'project.weather.h3': 'Suporte à tecla Enter e leitura imediata dos indicadores',
  'project.weather.alt': 'Tela do Consulta de Clima com busca por cidade e atalhos para capitais',

  'project.dashboard.title': 'Dashboard de Séries',
  'project.dashboard.summary': 'Dashboard com gráfico de barras para comparar a popularidade de séries, com filtro por gênero e seleção de ordenação.',
  'project.dashboard.problem': 'Transformar um conjunto de dados de séries em uma visualização comparável, em que o usuário consiga recortar por gênero e reordenar os resultados.',
  'project.dashboard.role': 'Estruturação dos dados, lógica de filtro e ordenação e atualização dinâmica do gráfico a cada seleção.',
  'project.dashboard.arch': 'Os dados das séries são filtrados pelo gênero escolhido, ordenados pelo critério selecionado e então redesenhados no gráfico de barras.',
  'project.dashboard.h1': 'Gráfico de barras atualizado dinamicamente a partir dos filtros',
  'project.dashboard.h2': 'Filtro por gênero e seleção de critério de ordenação',
  'project.dashboard.h3': 'Interface com barra de navegação e área de gráfico em largura total',
  'project.dashboard.alt': 'Gráfico de barras do Dashboard de Séries com filtros de gênero e ordenação',

  'project.googleClone.title': 'Clone da Página Inicial do Google',
  'project.googleClone.summary':
    'Recriação fiel da página de busca com redirecionamento real, suporte a Enter e overlay de pesquisa por voz.',
  'project.googleClone.problem':
    'Praticar alinhamento preciso, fidelidade visual e interações de teclado sem bibliotecas.',
  'project.googleClone.role': 'Marcação semântica, CSS e manipulação de eventos de busca.',
  'project.googleClone.arch':
    'Formulário captura termo e redireciona para consulta real, com modal simulando entrada por voz.',
  'project.googleClone.h1': 'Redirecionamento direto de busca pela tecla Enter ou botão',
  'project.googleClone.h2': 'Interface dedicada simulando pesquisa por voz',
  'project.googleClone.h3': 'Fidelidade de espaçamento e alinhamento responsivo',
  'project.googleClone.alt': 'Tela do clone da página inicial do Google',

  'project.photography.title': 'Site de Fotografia',
  'project.photography.summary':
    'Portfólio fotográfico com galeria visual em grid, navegação por âncoras e layout adaptável.',
  'project.photography.problem':
    'Equilibrar imagens de diferentes proporções mantendo leitura clara e navegação direta.',
  'project.photography.role': 'Construção da galeria e responsividade em CSS puro.',
  'project.photography.arch': 'Padrão multi-seção estático com links internos e grid fluido.',
  'project.photography.h1': 'Galeria responsiva com assets otimizados localmente',
  'project.photography.h2': 'Navegação direta por âncoras entre seções',
  'project.photography.h3': 'Adaptação consistente entre desktop e celular',
  'project.photography.alt': 'Tela do site de fotografia',

  'project.blog.title': 'Site Blog',
  'project.blog.summary':
    'Layout editorial de blog com listagem de artigos, destaques e versão dedicada em modo escuro.',
  'project.blog.problem':
    'Estruturar leitura confortável de artigos e testar variação cromática para tema escuro.',
  'project.blog.role': 'HTML semântico, organização tipográfica e implementação da variante dark.',
  'project.blog.arch': 'Folhas de estilo separadas demonstrando tema claro e tema escuro.',
  'project.blog.h1': 'Organização editorial de posts, categorias e autor',
  'project.blog.h2': 'Versão alternativa em modo escuro incluída na demo',
  'project.blog.h3': 'Estrutura limpa em HTML, CSS e JavaScript',
  'project.blog.alt': 'Tela do site de blog',

  'project.profileCard.title': 'Cartão de Perfil Responsivo',
  'project.profileCard.summary':
    'Componente de cartão pessoal construído em HTML semântico e Flexbox com foco em responsividade.',
  'project.profileCard.problem':
    'Dominar alinhamento com Flexbox e pontos de quebra CSS sem apoio de frameworks.',
  'project.profileCard.role': 'Implementação completa em HTML5 e CSS3.',
  'project.profileCard.arch': 'Cartão único centralizado adaptando orientação entre mobile e desktop.',
  'project.profileCard.h1': 'Alinhamento e distribuição precisa de elementos com Flexbox',
  'project.profileCard.h2': 'Adaptação entre layout vertical e horizontal via media queries',
  'project.profileCard.h3': 'Marcação semântica e limpa',
  'project.profileCard.alt': 'Tela do cartão de perfil responsivo',

  // Tags
  'tag.react': 'React',
  'tag.typescript': 'TypeScript',
  'tag.tailwind': 'Tailwind CSS',
  'tag.js': 'JavaScript',
  'tag.html': 'HTML',
  'tag.css': 'CSS',
  'tag.scss': 'SCSS',
  'tag.firebase': 'Firebase / Firestore',
  'tag.qrcode': 'QR Code',
  'tag.api': 'API REST',
  'tag.async': 'async/await',
  'tag.dom': 'DOM',
  'tag.responsive': 'Responsivo',
  'tag.python': 'Python',
  'tag.fastapi': 'FastAPI',
  'tag.postgres': 'PostgreSQL',
  'tag.supabase': 'Supabase',
  'tag.security': 'Segurança web',
  'tag.pgvector': 'pgvector',
  'tag.llm': 'LLM',
  'tag.rag': 'RAG',
  'tag.nodejs': 'Node.js',
  'tag.trpc': 'tRPC',
  'tag.drizzle': 'Drizzle ORM',
  'tag.docker': 'Docker',
  'tag.polars': 'Polars',
  'tag.duckdb': 'DuckDB',
  'tag.svg': 'SVG Charts',
  'tag.a11y': 'Acessibilidade',
  'tag.i18n': 'i18n',
  'tag.audio': 'Audio API',
  'tag.darkMode': 'Modo escuro',
  'tag.java': 'Java',
  'tag.springBoot': 'Spring Boot',
  'tag.openfeign': 'OpenFeign',
  'tag.designPatterns': 'Design Patterns',
  'tag.swagger': 'Swagger',
  'tag.springAi': 'Spring AI',
  'tag.voice': 'Voz',
  'tag.functionCalling': 'Function Calling',
  'tag.nextjs': 'Next.js',
  'tag.prisma': 'Prisma',
  'tag.genai': 'IA Generativa',
  'tag.ats': 'ATS',
  'tag.saas': 'SaaS',

  // Serviços
  'services.page.title': 'Serviços e soluções sob medida',
  'services.audienceLabel': 'Para quem é',
  'services.deliverablesLabel': 'O que entrego',
  'services.timelineLabel': 'Prazo médio',
  'services.startingFromLabel': 'A partir de R$',
  'services.examplesLabel': 'Referências ligadas',
  'services.offer.web.title': 'Sites e landing pages sob medida',
  'services.offer.web.for':
    'Profissionais, estúdios e empresas que precisam de presença digital rápida, clara e fiel à marca — sem cara de template pronto.',
  'services.offer.web.timeline': '1–2 semanas',
  'services.offer.web.d1': 'Design responsivo pensado primeiro para celular e acessível',
  'services.offer.web.d2': 'Performance alta, SEO técnico e suporte bilíngue (PT/EN) se necessário',
  'services.offer.web.d3': 'Código limpo em React/TypeScript ou HTML/CSS pronto para evoluir',
  'services.offer.systems.title': 'Sistemas web e painéis de dados',
  'services.offer.systems.for':
    'Operações que hoje dependem de planilhas manuais e precisam centralizar cadastros, estoques, reservas ou métricas.',
  'services.offer.systems.timeline': '3–6 semanas',
  'services.offer.systems.d1': 'Modelagem de banco de dados relacional (SQL) ou tempo real (Firestore)',
  'services.offer.systems.d2': 'APIs seguras, autenticação e controle de acesso por perfil',
  'services.offer.systems.d3': 'Dashboards claros com filtros, exportação e indicadores objetivos',
  'services.offer.ai.title': 'Automações e assistentes com IA',
  'services.offer.ai.for':
    'Times de atendimento ou backoffice que querem reduzir trabalho repetitivo na triagem de pedidos e fluxos conversacionais.',
  'services.offer.ai.timeline': '3–6 semanas',
  'services.offer.ai.d1': 'Estruturação e melhoria de fluxos de chatbot com base em métricas reais',
  'services.offer.ai.d2': 'Integrações entre formulários, e-mail, APIs internas e modelos de linguagem',
  'services.offer.ai.d3': 'Critérios claros de revisão humana para evitar respostas imprecisas',

  'services.process.title': 'Como funciona o processo',
  'services.process.subtitle': 'Etapas simples e previsíveis do primeiro contato até a entrega.',
  'services.process.s1.title': 'Conversa e diagnóstico',
  'services.process.s1.desc':
    'Entendemos o problema real, quem vai usar e o que já existe hoje antes de escolher ferramentas.',
  'services.process.s2.title': 'Proposta e escopo fechado',
  'services.process.s2.desc':
    'Defino entregas, prazos e arquitetura de forma transparente, sem surpresas no meio do caminho.',
  'services.process.s3.title': 'Construção em ciclos curtos',
  'services.process.s3.desc':
    'Você acompanha o progresso em versões testáveis no navegador e valida os ajustes cedo.',
  'services.process.s4.title': 'Entrega, código e suporte',
  'services.process.s4.desc':
    'Publicação no ar, documentação essencial e período combinado de acompanhamento após o lançamento.',

  'services.faq.title': 'Perguntas frequentes',
  'services.faq.q1.q': 'Como funciona o orçamento e prazo?',
  'services.faq.q1.a':
    'Depende do escopo: uma landing page bem resolvida leva de 1 a 2 semanas; sistemas com banco de dados ou integrações costumam levar de 3 a 6 semanas, divididos em marcos claros.',
  'services.faq.q2.q': 'O código fica comigo após a entrega?',
  'services.faq.q2.a':
    'Sim. Entrego o repositório documentado em sua conta do GitHub e oriento o deploy sem aprisionar o projeto a plataformas proprietárias.',
  'services.faq.q3.q': 'Você também faz manutenção de sistemas existentes?',
  'services.faq.q3.a':
    'Sim, especialmente em front-end React/TypeScript, integrações REST, bancos SQL/Firestore e melhoria de fluxos de atendimento.',
  'services.faq.q4.q': 'Como começamos?',
  'services.faq.q4.a':
    'Envie um resumo breve pela página de Contato ou por e-mail. Respondo em até 1 dia útil com perguntas objetivas ou sugestão de conversa rápida.',
  'services.cta.title': 'Quer tirar um projeto do papel?',
  'services.cta.button': 'Pedir orçamento',

  // Sobre & Trajetória
  'about.page.title': 'Sobre & trajetória',
  'about.bio.title': 'Quem está por trás do código',
  'about.bio.p1':
    'Sou Yuri Cardoso, desenvolvedor full-stack em início de carreira. No IPREDE, num projeto de extensão da UFC, desenvolvo funcionalidades back-end em Node.js com Firebase, valido rotas no Postman, trabalho com Pull Requests e documento os requisitos e o back-end.',
  'about.bio.p2':
    'Também sou Assistente de Curadoria de Chatbot na Lanlink: analiso conversas reais, ajusto fluxos e acompanho métricas de atendimento. Isso me dá uma visão prática de onde web, dados e IA se encontram.',
  'about.bio.p3':
    'Curso Sistemas e Mídias Digitais na UFC e sou técnico em Informática pelo IFCE. Nos meus projetos uso TypeScript, React, Node.js, Python e SQL.',
  'about.photoAlt': 'Foto de perfil de Yuri Cardoso',
  'about.facts.locationLabel': 'Base & modelo',
  'about.facts.locationValue': 'Fortaleza, CE · Presencial, híbrido ou remoto',
  'about.facts.availabilityLabel': 'Disponibilidade',
  'about.facts.languagesLabel': 'Idiomas',
  'about.facts.languages.pt': 'Português (nativo)',
  'about.facts.languages.en': 'Inglês (avançado)',
  'about.facts.languages.esfr': 'Espanhol & Francês (básico)',
  'about.facts.focusLabel': 'Foco atual',
  'about.facts.focusValue': 'Full-Stack Web + IA aplicada & Dados',
  'about.timeline.title': 'Experiência e formação',
  'about.timeline.kind.work': 'Experiência',
  'about.timeline.kind.education': 'Formação',
  'experience.badge.current': 'Atual',
  'about.certifications.title': 'Certificações e capacitações',
  'about.events.title': 'Comunidade e eventos',

  // Experiências, Formação, Certificados & Evento reais
  'experience.iprede.role': 'Desenvolvedor Back-end · Bolsista Voluntário PREX',
  'experience.iprede.period': 'Ago 2026 – Atual',
  'experience.iprede.description': 'Desenvolvimento de funcionalidades back-end em JavaScript/Node.js integradas ao Firebase (banco não relacional), validação de rotas com Postman e qualidade de código com ESLint em fluxo Git/GitHub com Pull Requests. Também elaboro os requisitos funcionais e não funcionais e a documentação técnica do back-end.',
  'experience.assistant.role': 'Assistente de Curadoria de Chatbot',
  'experience.assistant.period': 'Mai 2025 – Atual',
  'experience.assistant.description':
    'Curadoria de diálogos, ajuste de fluxos conversacionais, análise de métricas de desempenho e colaboração com equipes para melhorar a experiência do usuário.',
  'experience.helpdesk.role': 'Técnico de Apoio ao Usuário de Informática (Helpdesk)',
  'experience.helpdesk.period': 'Jun 2024 – Mai 2025',
  'experience.helpdesk.description':
    'Suporte técnico a usuários, diagnóstico e resolução de incidentes de hardware e software, acompanhamento de chamados e boas práticas de atendimento.',
  'experience.apprentice.role': 'Jovem Aprendiz em TI',
  'experience.apprentice.period': 'Fev 2023 – Mai 2024',
  'experience.apprentice.description':
    'Apoio às rotinas de TI e suporte interno, manutenção de equipamentos, auxílio aos colaboradores e organização da infraestrutura tecnológica.',
  'education.degree.period': '2024 – Atual',
  'education.degree.course': 'Bacharelado em Sistemas e Mídias Digitais',
  'education.technical.period': '2019 – 2023',
  'education.technical.course': 'Curso Técnico em Informática',

  'certificate.database': 'Banco de Dados',
  'certificate.networks': 'Redes',
  'certificate.ai': 'IA & Chatbots',
  'certificate.support': 'Suporte e infraestrutura',
  'certificate.oracle.name': 'Banco de Dados Oracle Completo 2026: SQL + PL/SQL + Modelagem',
  'certificate.linux.name': 'Aprenda tudo sobre o Linux! Completo e atualizado v2026',
  'certificate.blip.name': 'Criando Chatbots com a plataforma BLIP',
  'certificate.genai.name': 'Curso de IA Generativa Online – 3.0',
  'certificate.itil.name': 'Biblioteca de boas práticas de gestão de TI (GSTI/ITSM) v3 (ITIL v3)',
  'certificate.itil.provider': 'Certificação / Capacitação',
  'certificate.networks.name': 'Estrutura e Funcionamento das Redes de Computadores',
  'certificate.support.name': 'Fundamentos do Suporte Técnico',
  'certificate.apprentice.name': 'Programa Jovem Aprendiz CIEE',
  'event.apple.name': 'Cocoa Heads Fortaleza',
  'event.apple.description': 'Comunidade para desenvolvedores de plataformas Apple',

  // Contato
  'contact.page.title': 'Contato',
  'contact.direct.title': 'Canais diretos',
  'contact.direct.alternatives': 'Alternativas rápidas:',
  'contact.direct.timezone': 'Fuso horário: Brasília (BRT, UTC-3)',
  'contact.direct.response': 'Costumo responder em até 1 dia útil.',
  'testimonials.title': 'Depoimentos',
  'testimonials.subtitle': 'Relatos de quem já trabalhou ou construiu projetos comigo.',
  'contact.form.title': 'Enviar mensagem',
  'contact.form.name': 'Seu nome',
  'contact.form.namePlaceholder': 'Ex.: Ana Silva',
  'contact.form.company': 'Empresa ou contexto (opcional)',
  'contact.form.companyPlaceholder': 'Ex.: Empresa X ou Projeto pessoal',
  'contact.form.timeline': 'Prazo estimado (opcional)',
  'contact.form.timelinePlaceholder': 'Ex.: Próximo mês, flexível',
  'contact.form.message': 'Mensagem',
  'contact.form.messagePlaceholder':
    'Conte brevemente o objetivo, contexto ou detalhes da vaga/projeto...',

  // Rodapé
  'footer.tagline': 'Desenvolvido com React, TypeScript e atenção ao detalhe.',
  'footer.rights': 'Todos os direitos reservados.',
} as const;
````

## File: src/types/index.ts
````typescript
import type { StaticImageData } from 'next/image';
import type { LucideIcon } from 'lucide-react';
import type { TranslationKey } from '../i18n/languageContext';

export type RoutePage = 'home' | 'projects' | 'services' | 'about' | 'contact';

export type AudienceMode = 'companies' | 'freelance';

export type HeroVisualMode = 'schematic' | 'photo';

export type ProjectCategory = 'web-fullstack' | 'ai-automation' | 'data' | 'interactive';

export type ProjectStatus = 'published' | 'coming-soon';

export type ProjectTier = 'case-study' | 'concept' | 'lab';

export type ProjectPreviewKind =
  | 'image'
  | 'currency-ui'
  | 'blueprint-copilot'
  | 'blueprint-helpdesk'
  | 'blueprint-pulso'
  | 'blueprint-saas';

/**
 * Como o projeto foi desenvolvido em relação ao uso de IA:
 * - manual: escrito sem uso de IA;
 * - assisted: escrito manualmente com apoio pontual de IA, com domínio quase pleno do código;
 * - ai-led: codificado majoritariamente por IA, mantendo domínio da estrutura e de como modificá-la.
 */
export type ProjectAiUsage = 'manual' | 'assisted' | 'ai-led';

export type TranslatableText = { key: TranslationKey } | { text: string };

export interface SocialLink {
  id: string;
  label: TranslatableText;
  href: string;
  icon: LucideIcon;
}

export interface Project {
  slug: string;
  tier: ProjectTier;
  status: ProjectStatus;
  categories: ProjectCategory[];
  techSlugs: string[];
  titleKey: TranslationKey;
  summaryKey: TranslationKey;
  problemKey: TranslationKey;
  roleKey: TranslationKey;
  architectureNoteKey: TranslationKey;
  highlightsKeys: [TranslationKey, TranslationKey, TranslationKey];
  resultsKeys?: TranslationKey[];
  tagsKeys: TranslationKey[];
  preview: ProjectPreviewKind;
  image?: StaticImageData | string;
  altKey?: TranslationKey;
  repoUrl?: string;
  demoUrl?: string;
  liveUrl?: string;
  /** Obrigatório para projetos publicados; conceitos (coming-soon) não têm código. */
  aiUsage?: ProjectAiUsage;
  featured?: boolean;
  labFeatured?: boolean;
  year: string;
  architectureNodes: string[];
}

export interface StackItem {
  slug: string;
  name: string;
  contextKey: TranslationKey;
  filterTech?: string;
}

export interface StackGroup {
  id: 'web' | 'backend' | 'ai' | 'learning';
  titleKey: TranslationKey;
  items: StackItem[];
}

export interface ServiceOffer {
  id: 'web' | 'systems' | 'ai';
  titleKey: TranslationKey;
  forKey: TranslationKey;
  timelineKey: TranslationKey;
  startingPrice?: string;
  deliverablesKeys: [TranslationKey, TranslationKey, TranslationKey];
  relatedProjectSlugs: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company?: string;
  quote: string;
}

export interface ProcessStep {
  number: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}

export interface FaqItem {
  id: string;
  questionKey: TranslationKey;
  answerKey: TranslationKey;
}

export type CertificateGroup = 'database' | 'networks' | 'ai' | 'support';

export interface Certificate {
  key: string;
  group?: CertificateGroup;
  name: TranslationKey;
  provider: TranslatableText;
  url?: string;
}

export type ExperienceKey = 'iprede' | 'assistant' | 'helpdesk' | 'apprentice';

export interface Experience {
  key: ExperienceKey;
  company: string;
  /** Experiência em andamento (exibe o selo "Atual"). */
  current?: boolean;
  /** Experiência em destaque (borda e selo de destaque). */
  highlight?: boolean;
}

export type EducationKey = 'degree' | 'technical';

export interface Education {
  key: EducationKey;
  institution: string;
}
````
