'use strict';
// Original Romanian teaching framework. Links reference the pedagogical approaches,
// not copied lesson text or images. The MD curriculum remains the content authority.
window.MATH_METHOD_SOURCES=[
 ['SUA · James Stewart, Daniel Clegg și Saleem Watson, Calculus (ediția 9)','Eșantionul editorial prezintă teoremele distinct de exemple, desene matematice asociate explicațiilor și soluții etapizate. Adaptăm acest principiu într-o paletă proprie, fără albastru.','https://blog.cengage.com/sneak-peek-new-editions-of-stewart-clegg-watson-calculus/'],
 ['Republica Moldova · EduResurse','Manualele școlare VI–XII și programele naționale sunt repere pentru ordinea materiei. Conținutul publicat aici rămâne original.','https://eduresurse.gov.md/'],
 ['Estonia · Matemaatika õpivaramu (Jan Willemson)','Volume independente accesibile de studiu, cu explicații și justificări; exemplele experimentale nu înlocuiesc curriculumul moldovenesc.','https://varamu.eu/gumnaasiumi-reaalharu-matemaatikaopik/'],
 ['Singapore · Dimensions Math 6–8','Model concret → reprezentare vizuală → simbol; exemplu, practică și transfer în viața reală.','https://www.singaporemath.com/products/dimensions-math-textbook-6a'],
 ['Japonia · Tokyo Shoseki, 新編 新しい数学','Descoperă problema, planifică rezolvarea, rezolvă și reflectează. Manualul include simulări pentru studiul de acasă.','https://ten.tokyo-shoseki.co.jp/text/chu_current/sugaku/point.html'],
 ['Anglia · White Rose / Collins KS3','Noțiuni în pași mici, reprezentări concrete și vizuale, fluență, justificare și rezolvarea problemelor.','https://collins.co.uk/collections/white-rose-maths/products/9780008400880'],
 ['SUA · Illustrative Mathematics 6–12','Problema introduce ideea; activitatea conduce la o sinteză și verificare scurtă.','https://accessim.org/9-12-integrated/integrated-math-3/course-guide/an-im-lesson?a=family'],
 ['SUA · OpenStax Algebra and Trigonometry 2e','Explicații, grafice matematice, exemple rezolvate urmate de exerciții similare și aplicații.','https://openstax.org/books/algebra-and-trigonometry-2e/pages/preface'],
 ['Franța · Sésamath','Recapitularea bazelor, progresia dificultății și instrumente interactive.','https://manuel.sesamath.net/index.php?page=liste_manuels'],
 ['Africa de Sud · Siyavula','Manual și practică digitală unite, exemple rezolvate cu explicații și verificări imediat după studiu.','https://www.siyavula.com/read/za/mathematics/grade-10/trigonometry-part-2/11-trigonometry-part-2-00']
];
window.MATH_FIGURES_BY_MODULE={
 'M06.01':['N.1'], 'M06.02':['VI.1'], 'M06.03':['VI.2'], 'M06.04':['VI.3','IX.4'], 'M06.05':['VI.4','VI.5','VI.6'],
 'M07.01':['VI.1','VIII.1','IX.1'], 'M07.02':['VII.1'], 'M07.03':['VII.2','VI.3'], 'M07.04':['VII.5','VII.2'], 'M07.05':['VII.3','VI.5'], 'M07.06':['VII.4'],
 'M08.01':['VIII.1'], 'M08.02':['VII.1'], 'M08.03':['VII.2','XI.1'], 'M08.04':['VIII.2'], 'M08.05':['IX.2'], 'M08.06':['VIII.3','VII.3'], 'M08.07':['VIII.4'], 'M08.08':['VIII.5','G.1'], 'M08.09':['VIII.6','IX.6'], 'M08.10':['VIII.7'],
 'M09.01':['IX.1','VIII.1'], 'M09.02':['IX.3'], 'M09.03':['IX.2'], 'M09.04':['IX.2','IX.3','VIII.2'], 'M09.05':['IX.4','XII.4'], 'M09.06':['IX.5','VIII.3'], 'M09.07':['IX.6','VI.4'], 'M09.08':['IX.7','VI.6'], 'M09.09':['IX.8','XII.6a'],
 'M10.01':['X.1'], 'M10.02':['X.3','VIII.1'], 'M10.03':['VII.1','IX.3'], 'M10.04':['X.2'], 'M10.05':['X.2','X.3','IX.2'], 'M10.06':['G.1','X.4','X.5','X.7'], 'M10.07':['X.6','X.7','VIII.4'],
 'M11.01':['XI.1'], 'M11.02':['XI.2a','XI.2b'], 'M11.03':['XI.3a','XI.3b'], 'M11.04':['XI.4'], 'M11.05':['A.1','VIII.2'], 'M11.06':['XI.5'], 'M11.07':['XI.5'], 'M11.08':['XI.6','XI.5'], 'M11.09':['XI.7','XI.8'],
 'M12.01':['XII.1'], 'M12.02':['XII.2'], 'M12.03':['XII.3'], 'M12.04':['XII.4','IX.4'], 'M12.05':['XII.5','IX.7'], 'M12.06':['XII.6a','XII.6b','IX.8'], 'M12.07':['XII.7','XI.4']
};
window.MATH_EXTRA_FIGURES=[
 {title:'N.1 · Scrierea pozițională a numerelor naturale',file:'figures/place-value.svg',caption:'În baza zece, fiecare poziție la stânga valorează de zece ori poziția precedentă. 3 482 = 3·1000 + 4·100 + 8·10 + 2.'},
 {title:'G.1 · Triunghi dreptunghic 5–12–13',file:'figures/right-triangle.svg',caption:'Privind din unghiul α, cateta opusă este 5 iar cea alăturată este 12. Ipotenuza este 13. sin α=5/13, cos α=12/13; 5²+12²=13².'},
 {title:'A.1 · Sistem liniar și matrice',file:'figures/matrix-system.svg',caption:'Coeficienții și termenii liberi se scriu în ordinea necunoscutelor. Matricea extinsă reprezintă același sistem de ecuații; soluția ilustrată este x=3, y=2.'}
];
