export default {
  extends: ["stylelint-config-standard-scss", "stylelint-config-recess-order"],
  plugins: [
    "stylelint-declaration-strict-value",
    "stylelint-high-performance-animation",
  ],
  rules: {
    "selector-class-pattern": [
      "^[a-z][a-z0-9]*(-[a-z0-9]+)*(__[a-z0-9]+(-[a-z0-9]+)*)?(--[a-z0-9]+(-[a-z0-9]+)*)?$",
      {
        message:
          "Les classes han de seguir BEM (bloc__element--modificador) en minúscules.",
      },
    ],
    "scss/dollar-variable-pattern": "^[a-z][a-z0-9]*(-[a-z0-9]+)*$",

    "scale-unlimited/declaration-strict-value": [
      ["/color$/", "fill", "stroke"],
      {
        ignoreKeywords: ["currentColor", "transparent", "inherit", "white"],
        message: "Usa una variable de la paleta per a aquest color.",
      },
    ],

    "plugin/no-low-performance-animation-properties": [
      true,
      { ignoreProperties: ["filter"] },
    ],
  },
};
