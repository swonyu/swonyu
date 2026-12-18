# SLA decisions / قرارات مستوى الخدمة

[June deadline / مهلة يونيو](https://swonyu.github.io/sla-review/#policy/2026-06/90/55/exclude/2026-06-16) · [July incident / بلاغ يوليو](https://swonyu.github.io/sla-review/verify.html#incident) · [العربية](#العربية)

## English

**Sample request, June 2026. Can the team move to 55 minutes without missing the target?**

> Yes, if the shorter deadline applies only to tickets opened from midnight on June 16, Riyadh time. On the sample tickets, 83 of 92 finished on time. That’s 90.2% against a 90% target. Applying 55 minutes to the whole month would bring it down to 87.0%.
>
> I’d keep the agreed June figure at 92.4%. Before changing the rule, please confirm the start date and whether tickets already open should keep their original deadline.

**Sample incident, July 2026.** The client asks to release the report now.

**Reply while the report is on hold**

> Please hold the July report. The file shows 88.9%, below the agreed 90% target. One ticket that closed on time is missing. If you’ve already shared the file, please ask the recipients to hold off on using it.
>
> I’ll check the replacement with the reporting team and update you within 30 minutes, even if the check is still open.

**If the check is still open at the 30-minute update**

> The latest test returned 11 tickets, but one belongs to August. Please keep the July report on hold. I’ll update you again within 30 minutes while reporting checks the July cutoff.

**Reply after reporting verifies the cutoff, matches every ID and field, and approves the replacement**

> The replacement matches the source on all 11 tickets. Nine of the 10 eligible tickets closed on time, so July met the 90% target. One cancelled ticket is excluded. Please use the verified replacement for July and send it to anyone who received the earlier file so they can replace their copy.

**Handoff to reporting**

- The original export shows 8 of 9 eligible tickets on time. It omits `T-2607-001`, which closed exactly on its deadline at midnight on 1 July in Riyadh. The other 10 records match. Both rates exclude the cancellation.
- Starting strictly after midnight reproduces the gap. Check the original query to establish the cause. Using UTC for July returns 11 rows but swaps the missing ticket for August ticket `T-2608-001`. Reject this result. It has no valid July rate.
- In the simulation, choose **Include midnight in Riyadh**. The window includes the start of 1 July and excludes the start of 1 August, both in Riyadh. Reporting must check the cutoff used for the replacement export and match every ID and field in that file to the source before approving it.

<div dir="rtl" lang="ar">

## العربية

**طلب تجريبي لشهر يونيو ٢٠٢٦. هل نقدر نقلّص المهلة إلى ٥٥ دقيقة ونحقق المستهدف؟**

> نعم، إذا طبّقنا المهلة الجديدة على التذاكر التي فُتحت بدءًا من منتصف ليل ١٦ يونيو بتوقيت الرياض. في هذا المثال، حُلّت ٨٣ تذكرة من أصل ٩٢ ضمن المهلة. بذلك نحقق ٩٠٫٢٪ مقابل مستهدف ٩٠٪. أما تطبيق المهلة على الشهر كاملًا فيخفّض النسبة إلى ٨٧٫٠٪.
>
> أقترح إبقاء نتيجة يونيو وفق الاتفاقية الحالية عند ٩٢٫٤٪. قبل اعتماد التغيير، نرجو تأكيد تاريخ السريان وما إذا كانت التذاكر المفتوحة قبل ذلك التاريخ ستحتفظ بمهلها الأصلية.

**بلاغ تجريبي لشهر يوليو ٢٠٢٦.** يطلب العميل نشر التقرير الآن.

**الرد أثناء التحقق**

> نرجو تأجيل نشر تقرير يوليو. النسبة في الملف ٨٨٫٩٪، وهي أقل من المستهدف المتفق عليه وهو ٩٠٪. تبيّن أن الملف لا يتضمن إحدى التذاكر التي أُغلقت ضمن المهلة. إذا كنتم قد أرسلتم الملف، فنرجو أن تطلبوا من المستلمين تأجيل استخدامه.
>
> سأراجع الملف البديل مع فريق التقارير وأوافيكم بالمستجدات خلال ٣٠ دقيقة، حتى لو كانت المراجعة لا تزال جارية.

**إذا حان موعد التحديث بعد ٣٠ دقيقة والمراجعة مستمرة**

> ظهرت في الاختبار الأخير ١١ تذكرة، لكن إحداها تخص أغسطس. نرجو الاستمرار في تأجيل نشر تقرير يوليو. سأوافيكم بتحديث آخر خلال ٣٠ دقيقة فيما يراجع فريق التقارير حدود فترة يوليو.

**الرد بعد أن يتحقق فريق التقارير من حدود الفترة ويطابق المعرّفات وجميع الحقول ويعتمد الملف البديل**

> طابق الملف البديل سجل المصدر في بيانات التذاكر الإحدى عشرة كلها. أُغلقت تسع من أصل عشر تذاكر خاضعة للاتفاقية ضمن المهلة، وبذلك تحقق مستهدف يوليو البالغ ٩٠٪. استُبعدت تذكرة ملغاة من الحساب. نرجو اعتماد هذا الملف لتقرير يوليو وإرساله إلى كل من استلم النسخة السابقة ليُحدّث نسخته.

**لفريق التقارير**

- يُظهر الملف الأصلي إغلاق ٨ من أصل ٩ تذاكر خاضعة للاتفاقية ضمن المهلة. التذكرة <bdi dir="ltr">T-2607-001</bdi> مفقودة منه. أُغلقت عند انتهاء مهلتها تمامًا، مع بداية ١ يوليو بتوقيت الرياض. تطابقت السجلات العشرة الأخرى. استُبعدت التذكرة الملغاة من حساب النسبتين.
- عند بدء الاستعلام بعد منتصف الليل يظهر النقص نفسه. راجعوا الاستعلام الأصلي لتحديد السبب. عند حساب يوليو بالتوقيت العالمي تظهر ١١ تذكرة، لكن تذكرة أغسطس <bdi dir="ltr">T-2608-001</bdi> تحل محل التذكرة المفقودة. ارفضوا هذه النتيجة. لا يصح احتساب نسبة يوليو منها.
- في المحاكاة، اختاروا **اشمل منتصف الليل في الرياض**. تشمل الفترة بداية ١ يوليو وتستبعد بداية ١ أغسطس بتوقيت الرياض. قبل اعتماد الملف البديل، تحقّقوا من حدود الفترة المستخدمة في تصديره وطابقوا معرّف كل تذكرة وجميع حقولها فيه مع سجل المصدر.

</div>

[July source records / سجل يوليو](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/examples/july.json) · [Cutoff tests / اختبارات حدود الفترة](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/tests/server/incident.test.ts#L15-L82) · [Browser test / اختبار المتصفح](https://github.com/swonyu/sla-review/blob/0849bc6df37646888f90cfadc9d5475c9686c1a6/tests/browser/incident.spec.ts#L23-L65)
