# Truffle Unicode fallback fonts

Truffle loads these TrueType faces at runtime for Arabic, Chinese, and Japanese
fallback rendering:

- Noto Sans Arabic Regular and Bold: official hinted builds from the
  [Noto Arabic project](https://notofonts.github.io/arabic/).
- Zen Kaku Gothic New Regular and Bold: official files from the
  [Google Fonts repository](https://github.com/google/fonts/tree/main/ofl/zenkakugothicnew).

Both families are distributed under the SIL Open Font License 1.1. Their
license texts are retained in the `licenses` directory.

Neither family provides a designed italic face. Italic and bold-italic Truffle
styles therefore use the corresponding upright Regular or Bold face while
preserving the requested style selection and Unicode coverage.
