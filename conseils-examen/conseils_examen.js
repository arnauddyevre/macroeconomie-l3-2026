/* Conseils pour l’examen, version étudiante : contenu projeté uniquement. */
window.COURSE = {"title":"Conseils pour l’examen","chapter":"Conseils pour l’examen","author":"Arnaud Dyèvre"};
window.SLIDES = [
  {
    "id": "couverture",
    "title": "Conseils pour l’examen",
    "part": "Conseils pour l’examen",
    "source": "",
    "layout": "cover",
    "cls": "cover",
    "html": "<div class=\"slide-body\"><div class=\"cover-label\">Macroéconomie L3</div><div class=\"cover-heading\"><h1>Conseils pour l’examen</h1></div><p class=\"cover-author\">Arnaud Dyèvre · HEC Paris</p><p class=\"cover-term\">Automne 2026</p></div>"
  },
  {
    "id": "conseils",
    "title": "Conseils d’ordre général",
    "part": "Conseils d’ordre général",
    "source": "",
    "cls": "",
    "html": "<ol class=\"ce-list\">\n      <li>Donner des réponses (même courtes) à <strong>toutes</strong> les questions\n        <ul><li>Retours marginaux décroissants par partie</li><li>Examen de deux heures&nbsp;: <em>court</em></li></ul></li>\n      <li data-step=\"1\">Si vous êtes bloqués sur les maths → l’intuition peut <strong>beaucoup</strong> aider\n        <ul><li>Points partiels accordés même si la réponse n’est pas complète/correcte</li></ul></li>\n      <li data-step=\"2\">Si vous n’avez aucune idée&nbsp;: <strong>définissez les termes importants</strong></li>\n      <li data-step=\"3\">Faire des examens passés\n        <ul><li>Même structure chaque année</li></ul></li>\n      <li data-step=\"4\">ChatGPT/Claude/Gemini sont de très bons tuteurs → mettez les slides en ligne et demandez aux IA/LLM de vous expliquer des concepts incompris</li>\n      <li data-step=\"5\">Pas de question piège&nbsp;: tout a été vu en cours</li>\n      <li data-step=\"6\">Si vous manquez de temps&nbsp;:\n        <ul><li>Relisez les slides attentivement</li><li>Faites des examens passés</li></ul></li>\n    </ol>"
  },
  {
    "id": "maths",
    "title": "Maîtrise des mathématiques",
    "part": "Maîtrise des mathématiques",
    "source": "",
    "cls": "",
    "html": "<div class=\"ce-math\"><p class=\"ce-head\">Seuls concepts à maîtriser&nbsp;:</p>\n      <ul class=\"ce-concepts\">\n        <li data-step=\"1\">Algèbre linéaire pour une équation à une inconnue <i>E.g.</i> <span class=\"m\">Y = c<sub>0</sub> + c<sub>1</sub>Y + I + G</span> → trouver la valeur de <span class=\"m\">Y</span></li>\n        <li data-step=\"2\">Dérivée d’une fonction puissance. Si <span class=\"m\">f(x) = x<sup>α</sup></span>, alors <span class=\"m\">∂f(x)/∂x = αx<sup>α−1</sup></span></li>\n        <li data-step=\"3\">Différence entre <strong>paramètres</strong>, variables <strong>exogènes</strong> et variables <strong>endogènes</strong> <i>E.g.</i>&nbsp;: les équations du modèle de Solow&nbsp;: <span class=\"m\">Y = AK<sup>α</sup>L<sup>1−α</sup></span> et <span class=\"m\">K̇ = I − δK</span></li>\n        <li data-step=\"4\">Optimisation convexe&nbsp;: <span class=\"m\"><span class=\"lim\"><span>max</span><span class=\"lim-sub\">K,L</span></span> Π = AK<sup>α</sup>L<sup>1−α</sup> − rK − wL</span></li>\n        <li data-step=\"5\">Trouver le taux de croissance d’une variable en fonction des taux de croissance de ses composantes. Si <span class=\"m\">Y = A<span class=\"paren\">(</span><span class=\"frac\"><span>K</span><span>L</span></span><span class=\"paren\">)</span><sup class=\"paren-exp\">α</sup><span class=\"frac\"><span>L</span><span>N</span></span>N</span>, alors <span class=\"m\">g<sub>Y</sub> = g<sub>A</sub> + αg<sub>K/L</sub> + g<sub>L/N</sub> + g<sub>N</sub></span><br>Méthode&nbsp;: prendre le logarithme, <span class=\"m\"><span class=\"fn\">ln</span>(ab) = <span class=\"fn\">ln</span> a + <span class=\"fn\">ln</span> b</span>, puis dériver, <span class=\"m\"><span class=\"frac\"><span><span class=\"fn\">d ln</span> x</span><span><span class=\"fn\">d</span>t</span></span> = <span class=\"frac\"><span>x&#775;</span><span>x</span></span> = g<sub>x</sub></span></li>\n        <li data-step=\"6\">Interpréter les causes d’une translation de courbe ou d’un changement de pente sur un graphique (croix keynésienne)</li>\n        <li data-step=\"7\">Trouver un équilibre stationnaire. <i>E.g.</i> <span class=\"m\">K̇ = 0 ⇒ K* = I/δ</span></li>\n      </ul></div>"
  },
  {
    "id": "apres-hec",
    "title": "Au-delà du cours",
    "part": "Au-delà du cours",
    "source": "Pritchett et Summers (1996), <i>Journal of Human Resources</i>. Sullivan et von Wachter (2009), <i>Quarterly Journal of Economics</i>. Branas <i>et al.</i> (2015), <i>BMJ Open</i>.",
    "cls": "",
    "html": "<ul class=\"ce-general\">\n      <li>Soyez sceptiques envers les discours des économistes dans les médias grand public</li>\n      <li data-step=\"1\">Familiarisez-vous le plus rapidement possible avec les agents codeurs (Claude Code, Codex, Gemini Code Assist)</li>\n      <li data-step=\"2\">Les idées économiques ont un impact réel et important, bien qu’avec un délai\n        <ul>\n          <li>La croissance réduit la mortalité des enfants&nbsp;: dans les pays en développement, la faible croissance des années 1980 explique plus d’un demi-million de décès d’enfants en 1990</li>\n          <li>Perdre son emploi réduit l’espérance de vie&nbsp;: aux États-Unis, après un licenciement collectif, la mortalité augmente de 50 à 100&nbsp;% l’année suivante, et un licenciement à 40 ans coûte 1 à 1,5 an d’espérance de vie</li>\n          <li>L’austérité en Grèce&nbsp;: les suicides augmentent brusquement d’environ un tiers en 2011, après de nouvelles mesures d’austérité</li>\n        </ul></li>\n      <li data-step=\"3\">N’hésitez pas à venir me voir plus tard lors de vos études ou lorsque vous aurez commencé le job de vos rêves</li>\n    </ul>\n    <p class=\"ce-merci\" data-step=\"4\">Merci, et bon courage&#8239;!</p>"
  }
];
