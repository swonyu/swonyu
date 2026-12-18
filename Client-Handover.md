# July SLA handover / تسليم تقرير يوليو

[Open the simulation / افتح المحاكاة](https://swonyu.github.io/sla-review/verify.html#incident) · [Browser test / اختبار المتصفح](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/tests/browser/incident.spec.ts#L23-L65)

## English

**Hold the original July export.** In this simulation the export shows 8 of 9 eligible tickets resolved on time (88.9%). The source shows 9 of 10 (90.0%). Both rates exclude one cancelled ticket. The missing ticket, `T-2607-001`, closed exactly on its deadline at midnight on July 1 in Riyadh. The incomplete file makes the client’s report show a missed target when July met the 90% agreement.

**What the demo shows.** Excluding Riyadh midnight reproduces the gap. The two files alone cannot establish which query produced it. Choose **Include midnight in Riyadh** in the demo. All 11 records should match the source, with 9 of 10 eligible tickets on time.

**Before release.** Reporting should confirm the query includes the start of July and excludes the start of August in Riyadh time. Compare each ticket ID and field in the replacement with the original source before publishing.

<div dir="rtl" lang="ar">

## العربية

**أوقف نشر ملف يوليو الأصلي.** في هذه المحاكاة، يُظهر الملف إغلاق ٨ من ٩ تذاكر خاضعة للاتفاقية ضمن المهلة (٨٨٫٩٪)، بينما يُظهر سجل المصدر إغلاق ٩ من ١٠ تذاكر ضمن المهلة (٩٠٫٠٪). تُستبعد تذكرة ملغاة من حساب النسبتين. أُغلقت التذكرة المفقودة <bdi dir="ltr">T-2607-001</bdi> عند انتهاء مهلتها تمامًا، مع بداية ١ يوليو بتوقيت الرياض. يُظهر الملف الناقص للعميل أن الخدمة أخفقت في بلوغ هدف ٩٠٪ في يوليو، رغم أنها حققته.

**ما تُظهره المحاكاة.** استبعاد منتصف الليل بتوقيت الرياض يعيد ظهور النقص. لا يكفي الملفان لتحديد الاستعلام الذي أنشأ الملف. في المحاكاة، اختر **اشمل منتصف الليل في الرياض**. يُفترض أن تتطابق السجلات الـ١١ مع المصدر، وأن تكون ٩ من ١٠ تذاكر خاضعة للاتفاقية قد أُغلقت ضمن المهلة.

**قبل النشر.** على فريق التقارير التأكد من أن الاستعلام يشمل لحظة بداية يوليو ويستبعد لحظة بداية أغسطس بتوقيت الرياض. طابق معرّف كل تذكرة وجميع حقولها في الملف البديل مع سجل المصدر قبل نشره.

</div>
