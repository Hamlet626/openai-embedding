import {getEmbedding, vectorSimilarity} from "./formatter/embeddings.js";
import * as fs from "fs";

const sample1=[
    "SURROGATE BENEFITS PACKAGEPatriot C onceptions2022/12Zoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G1SURRO G ATEBENEFITSPA C KA G ESurrogateName:Date:12/16/2022MichelleMauerState:MaritalStatus:SingleFLFirstTimeSurrogate?YesMainPregnancy C ompensation$41,800.00Asingletonpregnancypaymentismadeatthefirstofthemonthfollowingthefirstultrasoundconfirmingafetalheartbeat. C ompensationispaidover10installmentsof$4,180permonth.Monthlynon-accountableallowance$300/Month(est.for12months)Includes:food,localtravel,phone,internet,tollandparkingexpenses.Paidatsigningoflegalcontracts$300/monthestimated12(twelve)monthsMultiplePregnancy C ompensation$7,000Intheeventthesurrogatebecomespregnantwithmorethanonefetus,anadditionalcompensationof$7,000willbepaidperfetus.Themultiplespaymentismadeatthefirstofthemonthfollowingthe20thgestationalweekofpregnancy. C ompensationispaidin5installments.InjectionMedicationStartFee$600Surrogatewillbeentitledtoamedicationstartfeeof$600uponthestartofcyclemedicationsexcludingbirthcontrolpillsandamockcycle.Feeispaidwithin10daysofthestartofmedicationandispaidpercycleattempt.Maternityclothingallowance$800Paidonceat15weeksofpregnancy+$200formultiples.WellnessBenefitProgram$600$600Totalamountpaidduringpregnancyforhealthandwellnessextrastoincludespecialtysupplements/prenatalmassages.Housekeeping$75/weekAllowancestartsat28weeksofpregnancyforhousekeepingreimbursementof$75aweek(max$900.) C ontractSigningBonus$500Zoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G2EmbryoTransferFee$1000Surrogatewillreceivea$1000feeforacompletedembryotransfer.Thisfeeincludeschildcareandhousekeepingexpenses.Feeispaidwithin10daysaftertheembryotransferandispaidpercycleattempt.Lostwagesandmileagereimbursementforthetransferarenotincludedinthefee.TravelReimbursementTBDIfthesurrogatetravelsover25milesorisrequiredtoboardanaircraftfortravelforanyreason,thefollowingwillapply.∙Mileageisreimbursedstartingatmile26roundtripat$.58permileandsurrogatemustshowmaps.∙ReasonableHotelReimbursement(ifrequiredfortravelorphysician)maximumis$250pernight.∙ G roundTransportation(rentalcarorUberorequivalentwithamaximumof$75perdaywhichincludesgasoline,parking,insuranceandtolls.)ReceiptsrequiredZoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G3∙Non-AccountableFoodAllowanceof$50perpersonperdayforsurrogateandonecompanion,whensurrogateisrequiredtobeawayfromhome8ormorehours.AirtravelandhotelstayswillbebookedandmanageddirectlythroughPatriot C onceptions. G roundtransportationwillbepaidbythesurrogateandreimbursedreceiptsrequired.Evaluation/ C anceled C ycle$500Intheeventthatthesurrogateisrequiredtodoamockcycleorthesurrogate'sembryotransferiscanceledafterthestartofestrogenorprogesteroneatnofaulttothesurrogate,sheisentitledto$500.InvasiveProcedure$500to$7,000Thesurrogateispaidthefollowingforeachprocedure,andaphysician'snotemayberequiredinordertobereimbursedforanyotherprocedurenotlistedbelow.∙Fetalreduction/Termination/D&EorD& C upto13weeks$1,500∙Fetalreduction/Termination/D&EorD& C after13weeks$2,500∙Ectopic/TubalPregnancySurgery$1,000∙ C VS/AmniocentesisHysteroscopy C ervical C erclageUterineBiopsy$500∙LossofOvary/FallopianTube(per)$2,500∙LossofReproductiveOrgans(HalfHysterectomy)$3,500∙LossofReproductiveOrgans(FullHysterectomy)$7,000∙ C -SectionDelivery$3,000BedRest/ActivityRestriction(PhysicianOrderRequired)$250/WeekIntheeventthatthesurrogateisorderedtoremainonbedrestorrestrictedactivity,anon-accountable$250perweekfeewillbepaidtothesurrogatetocoveradditionalchildcare,housekeeping,andmiscellaneousZoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G4expensesassociatedwithbedrest.Surrogatemustprovideaphysician'snotestatingsheistobeonbedrestorrestrictionofdutiesandastartdate.BreastMilk$300/WeekIfthesurrogateiswillingtopumpherbreastmilkandtheintendingparent(s)chosetoaccept,thesurrogatewillbereimbursed$300perweekplusthecostofpumping/shippingsupplies.Receiptsarerequiredforpurchasedpumpingsuppliesandshippingexpenses.Feewillbepaidwithsurrogate'smonthlyexpensereimbursement.LifeInsuranceTBDSurrogatewillbeprovidedwitha$250,000,18-monthtermlifeinsurancepolicyafterconfirmationofpregnancybyheartbeatultrasound.Theintendingparent(s)willhave$100,000ofcoverageonthesametermlifepolicy.HealthInsuranceTBDSurrogatewillbeenrolledintoaplantocoverthesurrogacypregnancyiftheydonothaveapolicythatcoverssurrogacywiththeassistanceofPatriotconceptionsandalicensedinsurancebroker.Theintendingparent(s)areresponsibleforallcostsrelatedtothepolicyincludingbutnotlimitedtopremiums,co-pays,co-insurance,sharedcosts,deductibles,out-of-pocketexpensesandprescriptions.Ifthesurrogatehasinsurancethatcoverssurrogacy,thenshewillbereimbursedthecostofthemonthlypremiumsstartingatthe1stofthemonthfollowingthesigningofcontracts.Theinsurancewillstayineffectfor3monthsafterthedeliveryor6monthsintheeventofcomplicationsrelatedtothepregnancyordelivery.Infectiousdisease(Yoursurrogatewillbecompensatedanadditional$5,000.00intheeventtheintendedparentsarecarriersofanyinfectiousdisease.Allpartieswillbeappropriatelyconsultedbymedicalprofessionalsoftherisksassociated)LostWages(NetHourlyRate)TBDIfthesurrogateisemployedatthetimeofthematchingwiththeintendingparent(s),thesurrogateiseligibleforlostwagesforactualtimeofftoattendIVFandspecialtyappointmentsonlyafterherinitialmedicalclearanceappointmentbytheIVFphysician.ThesurrogateisnotpaidlostwagesforroutineOBappointments.Ifthesurrogateisorderedtonolongerworkorbeplacedonbedrest/restrictedactivity,sheisentitledtolostZoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G5wages.Lostwagesarepaidfor4weekspostvaginaldeliveryand6weekspostcesareandelivery.Thesurrogatemustfileforstatedisabilityandtheintendingparent(s)areresponsiblefortheweeklynetwageafterstatedisability.Inadditiontoanystatedisabilitygraceperiod.Acurrentpaycheckstubwillberequiredatthetimeoflegalcontracts.Intheeventofanemploymentchangepaidatahigherrate,nochangescanbemade.Thesurrogate'sspouseorcompanionwillreceiveaflatrateof$500perweek.Ifasurrogateisunemployed,lostwageswillnotapplyforheronly.Miscellaneous - Selection of OBGYNSurrogate gets to choose her OBGYN and delivery hospital provided they are in network with her insurance. Inaddition, only if carrying multiples, surrogate will be required to deliver at a level 2 NICU hospital. If thetreating physician at any time requires the surrogate to delivery at a level 3 NICU, surrogate will be required todelivery at a level 3 NICU. The treating physician must have privileges at the delivery hospital. Hospitals andphysicians must be in network. Verification by Patriot Conceptions upon release from IVF clinic forcompliance.Miscellaneous - DeliveryShould Surrogate deliver upon the commencement of 34 weeks gestation (singleton) or 32 weeks gestation(twins), regardless of the outcome, surrogate is paid her full compensation and twins fee. In the eventsurrogate delivers prior to the above stated, full compensation and twins fee will be paid upon the babiesdischarge from the hospital. Otherwise the surrogate will receive a prorated payment for the month shecarried though.**Please initial each of the items that you agree to below**Maximum number of babies I am willing to carry?SingletonTwinsPregnancy:Willing to undergo a fetal reduction/termination for any highly medically recommended reason, including athreat to your own life, up to 24 weeks?YesZoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G6NoIf marked yes, are there anyexclusions?Travel:Surrogate understands that she cannot travel outside the USA during thisagreement.Surrogate understands that she can travel within the US up to the 20th weekgestation.She may not travel outside of her ",
    "theeventofcomplicationsrelatedtothepregnancyordelivery.Infectiousdisease(Yoursurrogatewillbecompensatedanadditional$5,000.00intheeventtheintendedparentsarecarriersofanyinfectiousdisease.Allpartieswillbeappropriatelyconsultedbymedicalprofessionalsoftherisksassociated)LostWages(NetHourlyRate)TBDIfthesurrogateisemployedatthetimeofthematchingwiththeintendingparent(s),thesurrogateiseligibleforlostwagesforactualtimeofftoattendIVFandspecialtyappointmentsonlyafterherinitialmedicalclearanceappointmentbytheIVFphysician.ThesurrogateisnotpaidlostwagesforroutineOBappointments.Ifthesurrogateisorderedtonolongerworkorbeplacedonbedrest/restrictedactivity,sheisentitledtolostZoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G5wages.Lostwagesarepaidfor4weekspostvaginaldeliveryand6weekspostcesareandelivery.Thesurrogatemustfileforstatedisabilityandtheintendingparent(s)areresponsiblefortheweeklynetwageafterstatedisability.Inadditiontoanystatedisabilitygraceperiod.Acurrentpaycheckstubwillberequiredatthetimeoflegalcontracts.Intheeventofanemploymentchangepaidatahigherrate,nochangescanbemade.Thesurrogate'sspouseorcompanionwillreceiveaflatrateof$500perweek.Ifasurrogateisunemployed,lostwageswillnotapplyforheronly.Miscellaneous - Selection of OBGYNSurrogate gets to choose her OBGYN and delivery hospital provided they are in network with her insurance. Inaddition, only if carrying multiples, surrogate will be required to deliver at a level 2 NICU hospital. If thetreating physician at any time requires the surrogate to delivery at a level 3 NICU, surrogate will be required todelivery at a level 3 NICU. The treating physician must have privileges at the delivery hospital. Hospitals andphysicians must be in network. Verification by Patriot Conceptions upon release from IVF clinic forcompliance.Miscellaneous - DeliveryShould Surrogate deliver upon the commencement of 34 weeks gestation (singleton) or 32 weeks gestation(twins), regardless of the outcome, surrogate is paid her full compensation and twins fee. In the eventsurrogate delivers prior to the above stated, full compensation and twins fee will be paid upon the babiesdischarge from the hospital. Otherwise the surrogate will receive a prorated payment for the month shecarried though.**Please initial each of the items that you agree to below**Maximum number of babies I am willing to carry?SingletonTwinsPregnancy:Willing to undergo a fetal reduction/termination for any highly medically recommended reason, including athreat to your own life, up to 24 weeks?YesZoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G6NoIf marked yes, are there anyexclusions?Travel:Surrogate understands that she cannot travel outside the USA during thisagreement.Surrogate understands that she can travel within the US up to the 20th weekgestation.She may not travel outside of her state after the 20th gestational week of the pregnancy and after the 36thgestational week she must stay within 200 miles of the planned delivery hospital. If traveling within her stateafter the 20th week gestation the agency (only) will need to be notified of travel. Surrogate will not bepermitted to travel within a known Zika area during the entire agreement.Zoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G7*If you have any planned travel, what are your travel dates and locations:Lost Wages (pay stub required):If employed, how many hours per week do youwork?What is your hourlyrate?What type ofemployment?Zoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G8REVIEW AND SIGN BELOWBy signing below, I understand the terms and conditions of the Surrogate Benefits Package. The terms are inaccordance with the policies written for the surrogate mother program at Patriot Conceptions. I understand thiswill be used to draft the Gestational Carrier Agreement with the Intending Parent(s), whom I match with. I maynot ask for additional compensation once I have been matched with my Intending Parent(s).Surrogate’sLegalName:DOB:Spouse’sLegalName:DOB:Surrogate’sSignature:Date:Zoho Sign Document ID: 2D8B0AB1-W_S4IW56HAL8JCDWBAABFKZ1CN1KPB0AMJ6V3TDKQ1G"
];
const sample2=[
    "SURROGATE BENEFITS PACKAGEPatriot C onceptions2023/01Zoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS1SURRO G ATEBENEFITSPA C KA G ESurrogateName:Date:01/09/2023ShandaehuntleyState:MaritalStatus:IntherelationshipAZFirstTimeSurrogate?YesMainPregnancy C ompensation$41,800.00Asingletonpregnancypaymentismadeatthefirstofthemonthfollowingthefirstultrasoundconfirmingafetalheartbeat. C ompensationispaidover10installmentsof$4,180permonth.Monthlynon-accountableallowance$300/Month(est.for12months)Includes:food,localtravel,phone,internet,tollandparkingexpenses.Paidatsigningoflegalcontracts$300/monthestimated12(twelve)monthsMultiplePregnancy C ompensation$7,000Intheeventthesurrogatebecomespregnantwithmorethanonefetus,anadditionalcompensationof$7,000willbepaidperfetus.Themultiplespaymentismadeatthefirstofthemonthfollowingthe20thgestationalweekofpregnancy. C ompensationispaidin5installments.InjectionMedicationStartFee$600Surrogatewillbeentitledtoamedicationstartfeeof$600uponthestartofcyclemedicationsexcludingbirthcontrolpillsandamockcycle.Feeispaidwithin10daysofthestartofmedicationandispaidpercycleattempt.Maternityclothingallowance$800Paidonceat15weeksofpregnancy+$200formultiples.WellnessBenefitProgram$800$600Totalamountpaidduringpregnancyforhealthandwellnessextrastoincludespecialtysupplements/prenatalmassages.Housekeeping$400Allowancestartsat28weeksofpregnancyforhousekeepingreimbursement. C ontractSigningBonus$500MatchingBonus$500Zoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS2EmbryoTransferFee$1000Surrogatewillreceivea$1000feeforacompletedembryotransfer.Thisfeeincludeschildcareandhousekeepingexpenses.Feeispaidwithin10daysaftertheembryotransferandispaidpercycleattempt.Lostwagesandmileagereimbursementforthetransferarenotincludedinthefee.TravelReimbursementTBDIfthesurrogatetravelsover25milesorisrequiredtoboardanaircraftfortravelforanyreason,thefollowingwillapply.∙Mileageisreimbursedstartingatmile26roundtripat$.58permileandsurrogatemustshowmaps.∙ReasonableHotelReimbursement(ifrequiredfortravelorphysician)maximumis$250pernight.∙ G roundTransportation(rentalcarorUberorequivalentwithamaximumof$75perdaywhichincludesgasoline,parking,insuranceandtolls.)ReceiptsrequiredZoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS3∙Non-AccountableFoodAllowanceof$50perpersonperdayforsurrogateandonecompanion,whensurrogateisrequiredtobeawayfromhome8ormorehours.AirtravelandhotelstayswillbebookedandmanageddirectlythroughPatriot C onceptions. G roundtransportationwillbepaidbythesurrogateandreimbursedreceiptsrequired.Evaluation/ C anceled C ycle$500Intheeventthatthesurrogateisrequiredtodoamockcycleorthesurrogate'sembryotransferiscanceledafterthestartofestrogenorprogesteroneatnofaulttothesurrogate,sheisentitledto$500.InvasiveProcedure$500to$7,000Thesurrogateispaidthefollowingforeachprocedure,andaphysician'snotemayberequiredinordertobereimbursedforanyotherprocedurenotlistedbelow.∙Fetalreduction/Termination/D&EorD& C upto13weeks$1,500∙Fetalreduction/Termination/D&EorD& C after13weeks$2,500∙Ectopic/TubalPregnancySurgery$1,000∙ C VS/AmniocentesisHysteroscopy C ervical C erclageUterineBiopsy$500∙LossofOvary/FallopianTube(per)$2,500∙LossofReproductiveOrgans(HalfHysterectomy)$3,500∙LossofReproductiveOrgans(FullHysterectomy)$7,000∙ C -SectionDelivery$3,000BedRest/ActivityRestriction(PhysicianOrderRequired)$250/WeekIntheeventthatthesurrogateisorderedtoremainonbedrestorrestrictedactivity,anon-accountable$250perweekfeewillbepaidtothesurrogatetocoveradditionalchildcare,housekeeping,andmiscellaneousZoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS4expensesassociatedwithbedrest.Surrogatemustprovideaphysician'snotestatingsheistobeonbedrestorrestrictionofdutiesandastartdate.BreastMilk$300/WeekIfthesurrogateiswillingtopumpherbreastmilkandtheintendingparent(s)chosetoaccept,thesurrogatewillbereimbursed$300perweekplusthecostofpumping/shippingsupplies.Receiptsarerequiredforpurchasedpumpingsuppliesandshippingexpenses.Feewillbepaidwithsurrogate'smonthlyexpensereimbursement.LifeInsuranceTBDSurrogatewillbeprovidedwitha$250,000,18-monthtermlifeinsurancepolicyafterconfirmationofpregnancybyheartbeatultrasound.Theintendingparent(s)willhave$100,000ofcoverageonthesametermlifepolicy.HealthInsuranceTBDSurrogatewillbeenrolledintoaplantocoverthesurrogacypregnancyiftheydonothaveapolicythatcoverssurrogacywiththeassistanceofPatriotconceptionsandalicensedinsurancebroker.Theintendingparent(s)areresponsibleforallcostsrelatedtothepolicyincludingbutnotlimitedtopremiums,co-pays,co-insurance,sharedcosts,deductibles,out-of-pocketexpensesandprescriptions.Ifthesurrogatehasinsurancethatcoverssurrogacy,thenshewillbereimbursedthecostofthemonthlypremiumsstartingatthe1stofthemonthfollowingthesigningofcontracts.Theinsurancewillstayineffectfor3monthsafterthedeliveryor6monthsintheeventofcomplicationsrelatedtothepregnancyordelivery.Infectiousdisease(Yoursurrogatewillbecompensatedanadditional$5,000.00intheeventtheintendedparentsarecarriersofanyinfectiousdisease.Allpartieswillbeappropriatelyconsultedbymedicalprofessionalsoftherisksassociated)LostWages(NetHourlyRate)TBDIfthesurrogateisemployedatthetimeofthematchingwiththeintendingparent(s),thesurrogateiseligibleforlostwagesforactualtimeofftoattendIVFandspecialtyappointmentsonlyafterherinitialmedicalclearanceappointmentbytheIVFphysician.ThesurrogateisnotpaidlostwagesforroutineOBappointments.Ifthesurrogateisorderedtonolongerworkorbeplacedonbedrest/restrictedactivity,sheisentitledtolostZoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS5wages.Lostwagesarepaidfor4weekspostvaginaldeliveryand6weekspostcesareandelivery.Thesurrogatemustfileforstatedisabilityandtheintendingparent(s)areresponsiblefortheweeklynetwageafterstatedisability.Inadditiontoanystatedisabilitygraceperiod.Acurrentpaycheckstubwillberequiredatthetimeoflegalcontracts.Intheeventofanemploymentchangepaidatahigherrate,nochangescanbemade.Thesurrogate'sspouseorcompanionwillreceiveaflatrateof$500perweek.Ifasurrogateisunemployed,lostwageswillnotapplyforheronly.Miscellaneous - Selection of OBGYNSurrogate gets to choose her OBGYN and delivery hospital provided they are in network with her insurance. Inaddition, only if carrying multiples, surrogate will be required to deliver at a level 2 NICU hospital. If thetreating physician at any time requires the surrogate to delivery at a level 3 NICU, surrogate will be required todelivery at a level 3 NICU. The treating physician must have privileges at the delivery hospital. Hospitals andphysicians must be in network. Verification by Patriot Conceptions upon release from IVF clinic forcompliance.Miscellaneous - DeliveryShould Surrogate deliver upon the commencement of 34 weeks gestation (singleton) or 32 weeks gestation(twins), regardless of the outcome, surrogate is paid her full compensation and twins fee. In the eventsurrogate delivers prior to the above stated, full compensation and twins fee will be paid upon the babiesdischarge from the hospital. Otherwise the surrogate will receive a prorated payment for the month shecarried though.**Please initial each of the items that you agree to below**Maximum number of babies I am willing to carry?SingletonTwinsPregnancy:Willing to undergo a fetal reduction/termination for any highly medically recommended reason, including athreat to your own life, up to 24 weeks?YesZoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS6NoIf marked yes, are there anyexclusions?Travel:Surrogate understands that she cannot travel outside the USA during thisagreement.Surrogate understands that she can travel within the US up to the 20th weekgestation.She may not travel outside of her state after the 20th gestational week of the pregnancy and after",
    "monthsintheeventofcomplicationsrelatedtothepregnancyordelivery.Infectiousdisease(Yoursurrogatewillbecompensatedanadditional$5,000.00intheeventtheintendedparentsarecarriersofanyinfectiousdisease.Allpartieswillbeappropriatelyconsultedbymedicalprofessionalsoftherisksassociated)LostWages(NetHourlyRate)TBDIfthesurrogateisemployedatthetimeofthematchingwiththeintendingparent(s),thesurrogateiseligibleforlostwagesforactualtimeofftoattendIVFandspecialtyappointmentsonlyafterherinitialmedicalclearanceappointmentbytheIVFphysician.ThesurrogateisnotpaidlostwagesforroutineOBappointments.Ifthesurrogateisorderedtonolongerworkorbeplacedonbedrest/restrictedactivity,sheisentitledtolostZoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS5wages.Lostwagesarepaidfor4weekspostvaginaldeliveryand6weekspostcesareandelivery.Thesurrogatemustfileforstatedisabilityandtheintendingparent(s)areresponsiblefortheweeklynetwageafterstatedisability.Inadditiontoanystatedisabilitygraceperiod.Acurrentpaycheckstubwillberequiredatthetimeoflegalcontracts.Intheeventofanemploymentchangepaidatahigherrate,nochangescanbemade.Thesurrogate'sspouseorcompanionwillreceiveaflatrateof$500perweek.Ifasurrogateisunemployed,lostwageswillnotapplyforheronly.Miscellaneous - Selection of OBGYNSurrogate gets to choose her OBGYN and delivery hospital provided they are in network with her insurance. Inaddition, only if carrying multiples, surrogate will be required to deliver at a level 2 NICU hospital. If thetreating physician at any time requires the surrogate to delivery at a level 3 NICU, surrogate will be required todelivery at a level 3 NICU. The treating physician must have privileges at the delivery hospital. Hospitals andphysicians must be in network. Verification by Patriot Conceptions upon release from IVF clinic forcompliance.Miscellaneous - DeliveryShould Surrogate deliver upon the commencement of 34 weeks gestation (singleton) or 32 weeks gestation(twins), regardless of the outcome, surrogate is paid her full compensation and twins fee. In the eventsurrogate delivers prior to the above stated, full compensation and twins fee will be paid upon the babiesdischarge from the hospital. Otherwise the surrogate will receive a prorated payment for the month shecarried though.**Please initial each of the items that you agree to below**Maximum number of babies I am willing to carry?SingletonTwinsPregnancy:Willing to undergo a fetal reduction/termination for any highly medically recommended reason, including athreat to your own life, up to 24 weeks?YesZoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS6NoIf marked yes, are there anyexclusions?Travel:Surrogate understands that she cannot travel outside the USA during thisagreement.Surrogate understands that she can travel within the US up to the 20th weekgestation.She may not travel outside of her state after the 20th gestational week of the pregnancy and after the 36thgestational week she must stay within 200 miles of the planned delivery hospital. If traveling within her stateafter the 20th week gestation the agency (only) will need to be notified of travel. Surrogate will not bepermitted to travel within a known Zika area during the entire agreement.Zoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS7*If you have any planned travel, what are your travel dates and locations:Lost Wages (pay stub required):If employed, how many hours per week do youwork?What is your hourlyrate?What type ofemployment?Zoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS8REVIEW AND SIGN BELOWBy signing below, I understand the terms and conditions of the Surrogate Benefits Package. The terms are inaccordance with the policies written for the surrogate mother program at Patriot Conceptions. I understand thiswill be used to draft the Gestational Carrier Agreement with the Intending Parent(s), whom I match with. I maynot ask for additional compensation once I have been matched with my Intending Parent(s).Surrogate’sLegalName:DOB:Spouse’sLegalName:DOB:Surrogate’sSignature:Date:Zoho Sign Document ID: 2D8B0AB1-SPYZIQGTSA9WHY51GOUMKY-0O_GKUACMK02695GT4YS"
];

const prompt="list every fee detail including date, amount, and dependency in different situation";
//[ 0.7433617597467157, 0.7447235327980611 ] -0.0013617730513454
//[ 0.7421355940629307, 0.7450708394078814 ] -0.0029352453449507
const prompt1="what are detail including date, amount, and dependency in different situation for all fees";
//[ 0.7319512654426742, 0.7350999906568436 ] -0.0031487252141694
//[ 0.7323427367288898, 0.7339730922258443 ] -0.0016303554969545
const prompt2="ALL fee category including details and dates an premises are as follows";
//[ 0.7255438911341734, 0.7254978629348877 ] 0.00004602819
//[ 0.7240166314331933, 0.726919886939532 ] -0.0029032555063387

const prompt3=`include all but only fee category including details and dates an premises, such as:`;
//[ 0.7207068154879225, 0.7235883323641089 ] -0.0028815168761864296
//[ 0.7194753747743569, 0.7252713244418598 ] -0.005795949667502964

const prompt4=`include all but only fee category including details and dates an premises, such as:
Life Insurance TBD
Surrogate will be provided with a $250,000, 18-month term life insurance policy after confirmation of pregnancy by heartbeat
ultrasound. The intending parent(s) will have $100,000 of coverage on the same term life policy.`;
//[ 0.833637504458321, 0.8295501256083405 ] 0.00408737884998045
//[ 0.8346163054083681, 0.8290923978816502 ] 0.005523907526717831
const prompt5=`include all but only fee category including details and dates an premises, such as:
XX Fee:
Surrogate will be paid $999/month after something occurs, only if she did something.`;
//[ 0.7925383608658229, 0.7967052001460562 ] -0.004166839280233314
//[ 0.7939355664327952, 0.7936874107725256 ] 0.0002481556602695889
const prompt6=`"The sun was shining brightly on the beach as I walked along the shore."
"I sat in the garden, watching the flowers sway gently in the breeze."
"The aroma of freshly brewed coffee filled the air as I stepped into the café."
"The sound of birds chirping in the trees outside my window woke me up this morning."
"I strolled through the park, admiring the vibrant colors of the autumn leaves."`;

const prompt7=`All fees categories with detail are listed below:`;
//[ 0.740633798237094, 0.7322857653747328 ] 0.008348032862361188
//[ 0.7365165100661207, 0.7340604227711439 ] 0.0024560872949768164

const prompt8=`All fees categories with detail are listed below:
Compensation Fee:
Surrogate will be paid $999/month after being pregnant.`;
//[ 0.8715340692933963, 0.8606879198412569 ] 0.010846149452139353
//[ 0.8693827843583269, 0.8639601098869797 ] 0.005422674471347255


const texts=[
    `Main PregnancyCompensation $ 46,800.00 A singleton pregnancy payment is made at the first of the month following the first ultrasound confirming a fetal heartbeat. Compensation is paid over 10 installments of $ 4,680 per month. Monthly non-accountable allowance $300/Month (est. for 12 months) Includes: food, local travel, phone, internet, toll and parking expenses. Paid at signing of legal contracts $300/month estimated 12 (twelve) months Multiple Pregnancy Compensation $7,000 In the event the surrogate becomes pregnant with more than one fetus, an additional compensation of $7,000 will be paid per fetus. The multiples payment is made at the first of the month following the 20th gestational week of pregnancy. Compensation is paid in 5 installments. Injection Medication Start Fee $600 Surrogate will be entitled to a medication start fee of $600 upon the start of cycle medications excluding birth control pills and a mock cycle. Fee is paid within 10 days of the start of medication and is paid per cycle attempt. Maternity clothing allowance $800 Paid once at 15 weeks of pregnancy +$200 for multiples. Wellness Benefit Program $800 $600 Total amount paid during pregnancy for health and wellness extras to include specialty supplements/ prenatal massages. Housekeeping $400 Allowance starts at 28 weeks of pregnancy for housekeeping reimbursement. Contract Signing Bonus $500 Matching Bonus $500
Zoho Sign Document ID: 2D8B0AB1-AWJKS-SYVV6GGH0RY8343QRMJGOOV-UXOGGSGITFPVW
2 Embryo Transfer Fee $1000 Surrogate will receive a $1000 fee for a completed embryo transfer. This fee includes childcare and housekeeping expenses. Fee is paid within 10 days after the embryo transfer and is paid per cycle attempt. Lost wages and mileage reimbursement for the transfer are not included in the fee. Travel Reimbursement TBD If the surrogate travels over 25 miles or is required to board an aircraft for travel for any reason, the following will apply. ∙ Mileage is reimbursed starting at mile 26 round trip at $.58 per mile and surrogate must showmaps. ∙ Reasonable Hotel Reimbursement (if required for travel or physician) maximum is $250 per night. ∙ Ground Transportation (rental car or Uber or equivalent with a maximum of $75 per day which includes gasoline, parking, insurance and tolls.) Receipts required
Zoho Sign Document ID: 2D8B0AB1-AWJKS-SYVV6GGH0RY8343QRMJGOOV-UXOGGSGITFPVW
3 ∙ Non-Accountable Food Allowance of $50 per person per day for surrogate and one companion, when surrogate is required to be away from home 8 or more hours. Air travel and hotel stays will be booked and managed directly through Patriot Conceptions. Ground transportation will be paid by the surrogate and reimbursed receipts required. Evaluation/Canceled Cycle $500 In the event that the surrogate is required to do a mock cycle or the surrogate's embryo transfer is canceled after the start of estrogen or progesterone at no fault to the surrogate, she is entitled to $500. Invasive Procedure $500 to $7,000 The surrogate is paid the following for each procedure, and a physician's note may be required in order to be reimbursed for any other procedure not listed below. ∙ Fetal reduction/Termination/D&E or D&C up to 13 weeks $1,500 ∙ Fetal reduction/Termination/D&E or D&C after 13 weeks $2,500 ∙ Ectopic/Tubal Pregnancy Surgery $1,000 ∙ CVS/Amniocentesis Hysteroscopy Cervical Cerclage Uterine Biopsy $500 ∙ Loss of Ovary / Fallopian Tube (per) $2,500 ∙ Loss of Reproductive Organs (Half Hysterectomy) $3,500 ∙ Loss of Reproductive Organs (Full Hysterectomy) $ 7,000 ∙ C-Section Delivery $3,000 Bed Rest/Activity Restriction (Physician Order Required) $250/Week In the event that the surrogate is ordered to remain on bed rest or restricted activity, a non-accountable $250 per week fee will be paid to the surrogate to cover additional childcare, housekeeping, and miscellaneous
Zoho Sign Document ID: 2D8B0AB1-AWJKS-SYVV6GGH0RY8343QRMJGOOV-UXOGGSGITFPVW
4 expenses associated with bed rest. Surrogate must provide a physician's note stating she is to be on bed rest or restriction of duties and a start date. Breast Milk $300/Week If the surrogate is willing to pump her breast milk and the intending parent(s) chose to accept, the surrogate will be reimbursed $300 per week plus the cost of pumping/shipping supplies. Receipts are required for purchased pumping supplies and shipping expenses. Fee will be paid with surrogate's monthly expense reimbursement. Life Insurance TBD Surrogate will be provided with a $250,000, 18-month term life insurance policy after confirmation of pregnancy by heartbeat ultrasound. The intending parent(s) will have $100,000 of coverage on the same term life policy. Health Insurance TBD Surrogate will be enrolled into a plan to cover the surrogacy pregnancy if they do not have a policy that covers surrogacy with the assistance of Patriot conceptions and a licensed insurance broker. The intending parent(s) are responsible for all costs related to the policy including but not limited to premiums, co-pays, co-insurance, shared costs, deductibles, out-of-pocket expenses and prescriptions. If the surrogate has insurance that covers surrogacy, then she will be reimbursed the cost of the monthly premiums starting at the 1st of the month following the signing of contracts. The insurance will stay in effect for 3 months after the delivery or 6 months in the event of complications related to the pregnancy or delivery. Infectious disease (Your surrogate will be compensated an additional $5,000.00 in the event the intended parents are carriers of any infectious disease. All parties will be appropriately consulted by medical professionals of the risks associated) Lost Wages (Net Hourly Rate) TBD If the surrogate is employed at the time of the matching with the intending parent(s), the surrogate is eligible for lost wages for actual time off to attend IVF and specialty appointments only after her initial medical clearance appointment by the IVF physician. The surrogate is not paid lost wages for routine OB appointments. If the surrogate is ordered to no longer work or be placed on bed rest/restricted activity, she is entitled to lost
Zoho Sign Document ID: 2D8B0AB1-AWJKS-SYVV6GGH0RY8343QRMJGOOV-UXOGGSGITFPVW
5 wages. Lost wages are paid for 4 weeks post vaginal delivery and 6 weeks post cesarean delivery. The surrogate must file for state disability and the intending parent(s) are responsible for the weekly net wage after state disability. In addition to any state disability grace period. A current paycheck stub will be required at the time of legal contracts. In the event of an employment change paid at a higher rate, no changes can be made. The surrogate's spouse or companion will receive a flat rate of $500 per week. If a surrogate is unemployed, lost wages will not apply for her only.`,

    `Below is an explanation of the compensation package for you if you choose to match with an 
Intended Parent. The amounts in the compensation package are not paid until after the Gestational 
Carrier Agreement (GCA - the Contract between you, the Surrogate, and the Intended Parents) is 
finalized. This Compensation Package is included into the GCA and all payments are made 
according to the GCA. Once signature is obtained for acknowledgment of compensation 
benefits the amounts will not be changed. 
Total Estimated Compensation up to $52,000 - $65,000 
Base Compensation: $40,000 
Once pregnancy has been confirmed by fetal heartbeat on ultrasound, you will start receiving 
$4,000 per month. This compensation will be broken out into (10) equal payments and paid the 
first of the month throughout the pregnancy. The last payment may be more to assure you are paid 
the full amount you and your parents have agreed to. 
Pre-Pregnancy Non-Accountable Allowance: $300 per Month
Once you have signed your GCA, you will be paid $300 per month every month until you reach 
your second trimester. This payment is to help you pay for things such as parking for doctor visits, 
childcare while you are at appointments, meals while you are out, over the counter vitamins, body 
pillows, additional cell phone charges, postage, and other items you might like. You do not need 
to send in receipts for these items. 
Injectable Medication: $500 
You will receive a one-time allowance of $500 for starting injectable medications at the start of 
the IVF cycle if necessary. 
Embryo Transfer: $1,000 
Usually, this will be a one-time payment after the embryo transfer. If you and your parents agree 
on more than one attempt and the first try is unsuccessful, you will receive $1,000 for each time 
you have completed an embryo transfer. 
Second/Third Trimester Non-Accountable Allowance: $1000 per Month (Max 7 Months)
When you reach the second trimester (13th week) you will start receiving $1,000 per month in 
place of your Pre-Pregnancy Non-Accountable $300 per month. This is paid to cover things like 
the lost wages of your partner or a friend who will go with you to appointments for support, 
house cleaning if you choose, additional childcare for appointments or in your third trimester, 
maternity clothing, parking, toll roads, faxing, printing expenses, or phone charges, 
etc. Basically, this is intended to help you pay for those things that might be needed to help you 
complete all the things you need to do as a surrogate. You do not need to send in invoices or 
receipts for these items. 
Surrogate Compensation and Benefit Package 
Maternity Medical Appointment Allowance: $3,000 - $4,000 
You will be paid a medical allowance of $125 for the initial medical screening appointment and 
$50 for each ongoing prenatal care appointment in your immediate area (<50 miles). For 
appointments outside of your residing city (>50 miles), you will be paid $100 for each of these 
appointments. This payment will cover childcare as needed for the appointment, fuel and 
maintenance of your vehicle to ensure that you have reliable transportation throughout the 
pregnancy. 
Lost Wages After Delivery: Varies
Max 4 weeks for a natural delivery; max 6 weeks for c-section. 
Possible Allowances:
Since every pregnancy is different, there are items that may be necessary and that we are not able 
to predict. Please find a non-comprehensive list of items below, which may or not be needed, but 
those you should be aware of: 
Multiple Pregnancy Allowance: $7,000
Full Participation Bonus: $500 
Dropped Cycle Allowance: $500 
Mock Cycle Allowance: $250 
Invasive Procedure Allowances: See below for type
List of invasive procedures and the allowance you may receive: 
o Hysteroscopy: $500 
o D&C: $500 
o Amniocentesis or CVS: $500 (for each needle) 
o Fetal Reduction: $1000 
o Ectopic Pregnancy: $500
o Cerclage Placement: $1,000 
o Abortion/Termination: $1,000
C-Section Allowance: $3,500 
Hysterectomy: $5,000 
Breast Milk Pumping Allowance: $200/Week 
Surrogate Compensation and Benefit Package 
Medical Insurance:
An individual insurance policy to cover the prenatal care, delivery and post-partum care during the 
surrogacy may be provided. 
***Any medical costs related to your surrogacy journey not covered by insurance (i.e. 
prescriptions, copays, ultrasounds, labs, etc.) are paid by the intended parents via your trust 
account and are not considered part of your non-accountable allowance. 
Life Insurance: 
Once a pregnancy is achieved, a life insurance policy may be purchased that would provide 
$250,000 to your beneficiaries. 
Each month you will complete a Fund Request Form (FRF) and submit to Agency to assist you 
with your payment. All payments are made on the first of the month. This should and will be 
explained to you by recruiting team, your legal representation, the Surrogate Support Team
and the finance team who works to get payments to you. If you do not understand or have any 
questions, ASK!!`,

    `Main PregnancyCompensation $ 50,000.00 A singleton pregnancy payment is made at the first of the month following the first ultrasound confirming a fetal heartbeat. Compensation is paid over 10 installments of $ 5,000 per month. Monthly non-accountable allowance $300/Month (est. for 12 months) Includes: food, local travel, phone, internet, toll and parking expenses. Paid at signing of legal contracts $300/month estimated 12 (twelve) months Multiple Pregnancy Compensation $7,000 In the event the surrogate becomes pregnant with more than one fetus, an additional compensation of $7,000 will be paid per fetus. The multiples payment is made at the first of the month following the 20th gestational week of pregnancy. Compensation is paid in 5 installments. Injection Medication Start Fee $600 Surrogate will be entitled to a medication start fee of $600 upon the start of cycle medications excluding birth control pills and a mock cycle. Fee is paid within 10 days of the start of medication and is paid per cycle attempt. Maternity clothing allowance $800 Paid once at 15 weeks of pregnancy +$200 for multiples. Wellness Benefit Program $600 $600 Total amount paid during pregnancy for health and wellness extras to include specialty supplements/ prenatal massages. Housekeeping $75/week Allowance starts at 28 weeks of pregnancy for housekeeping reimbursement of $75 a week (max $900.) Contract Signing Bonus $500 {{Initial:Recipient1*}}
Zoho Sign Document ID: ZSXS0NRCHL5BAV4AIIHQS7FCLY_F2KVUM7PRYRESTEI
2 Embryo Transfer Fee $1000 Surrogate will receive a $1000 fee for a completed embryo transfer. This fee includes childcare and housekeeping expenses. Fee is paid within 10 days after the embryo transfer and is paid per cycle attempt. Lost wages and mileage reimbursement for the transfer are not included in the fee. Travel Reimbursement TBD If the surrogate travels over 25 miles or is required to board an aircraft for travel for any reason, the following will apply. ∙ Mileage is reimbursed starting at mile 26 round trip at $.58 per mile and surrogate must showmaps. ∙ Reasonable Hotel Reimbursement (if required for travel or physician) maximum is $250 per night. ∙ Ground Transportation (rental car or Uber or equivalent with a maximum of $75 per day which includes gasoline, parking, insurance and tolls.) Receipts required {{Initial:Recipient1*}}
Zoho Sign Document ID: ZSXS0NRCHL5BAV4AIIHQS7FCLY_F2KVUM7PRYRESTEI
3 ∙ Non-Accountable Food Allowance of $50 per person per day for surrogate and one companion, when surrogate is required to be away from home 8 or more hours. Air travel and hotel stays will be booked and managed directly through Patriot Conceptions. Ground transportation will be paid by the surrogate and reimbursed receipts required. Evaluation/Canceled Cycle $500 In the event that the surrogate is required to do a mock cycle or the surrogate's embryo transfer is canceled after the start of estrogen or progesterone at no fault to the surrogate, she is entitled to $500. Invasive Procedure $500 to $7,000 The surrogate is paid the following for each procedure, and a physician's note may be required in order to be reimbursed for any other procedure not listed below. ∙ Fetal reduction/Termination/D&E or D&C up to 13 weeks $1,500 ∙ Fetal reduction/Termination/D&E or D&C after 13 weeks $2,500 ∙ Ectopic/Tubal Pregnancy Surgery $1,000 ∙ CVS/Amniocentesis Hysteroscopy Cervical Cerclage Uterine Biopsy $500 ∙ Loss of Ovary / Fallopian Tube (per) $2,500 ∙ Loss of Reproductive Organs (Half Hysterectomy) $3,500 ∙ Loss of Reproductive Organs (Full Hysterectomy) $ 7,000 ∙ C-Section Delivery $3,000 Bed Rest/Activity Restriction (Physician Order Required) $250/Week In the event that the surrogate is ordered to remain on bed rest or restricted activity, a non-accountable $250 per week fee will be paid to the surrogate to cover additional childcare, housekeeping, and miscellaneous {{Initial:Recipient1*}}
Zoho Sign Document ID: ZSXS0NRCHL5BAV4AIIHQS7FCLY_F2KVUM7PRYRESTEI
4 expenses associated with bed rest. Surrogate must provide a physician's note stating she is to be on bed rest or restriction of duties and a start date. Breast Milk $300/Week If the surrogate is willing to pump her breast milk and the intending parent(s) chose to accept, the surrogate will be reimbursed $300 per week plus the cost of pumping/shipping supplies. Receipts are required for purchased pumping supplies and shipping expenses. Fee will be paid with surrogate's monthly expense reimbursement. Life Insurance TBD Surrogate will be provided with a $250,000, 18-month term life insurance policy after confirmation of pregnancy by heartbeat ultrasound. The intending parent(s) will have $100,000 of coverage on the same term life policy. Health Insurance TBD Surrogate will be enrolled into a plan to cover the surrogacy pregnancy if they do not have a policy that covers surrogacy with the assistance of Patriot conceptions and a licensed insurance broker. The intending parent(s) are responsible for all costs related to the policy including but not limited to premiums, co-pays, co-insurance, shared costs, deductibles, out-of-pocket expenses and prescriptions. If the surrogate has insurance that covers surrogacy, then she will be reimbursed the cost of the monthly premiums starting at the 1st of the month following the signing of contracts. The insurance will stay in effect for 3 months after the delivery or 6 months in the event of complications related to the pregnancy or delivery. Infectious disease (Your surrogate will be compensated an additional $5,000.00 in the event the intended parents are carriers of any infectious disease. All parties will be appropriately consulted by medical professionals of the risks associated) Lost Wages (Net Hourly Rate) TBD If the surrogate is employed at the time of the matching with the intending parent(s), the surrogate is eligible for lost wages for actual time off to attend IVF and specialty appointments only after her initial medical clearance appointment by the IVF physician. The surrogate is not paid lost wages for routine OB appointments. If the surrogate is ordered to no longer work or be placed on bed rest/restricted activity, she is entitled to lost {{Initial:Recipient1*}}
Zoho Sign Document ID: ZSXS0NRCHL5BAV4AIIHQS7FCLY_F2KVUM7PRYRESTEI
5 wages. Lost wages are paid for 4 weeks post vaginal delivery and 6 weeks post cesarean delivery. The surrogate must file for state disability and the intending parent(s) are responsible for the weekly net wage after state disability. In addition to any state disability grace period. A current paycheck stub will be required at the time of legal contracts. In the event of an employment change paid at a higher rate, no changes can be made. The surrogate's spouse or companion will receive a flat rate of $500 per week. If a surrogate is unemployed, lost wages will not apply for her only.`,

    `**\tPAYMENTS\tSUBJECT\tTO\tCHANGE\tDURING\tGCA\tNEGOTIATION\t**
Surrogate Fee
Paid\tat\t($4500)\tper\tmonth.\tFirst\tpayment\tdue\ton\tthe\t1st of\tthe\tmonth\tfollowing\t
confirmation\tof\tpregnancy\tby\tultrasound\tand\tfetal\theartbeat.\t\tThe\tbalance\tpaid\t
no\tlater\tthan\ttwo\tweeks (14\tdays)\tafter\tbirth\tor\totherwise\tnegotiated\tin\tthe\t
legal\tcontract\treview\tby\tattorneys.
**FINAL\tFEE\tPAYMENT\tSTRUCTURE\tTO\tBE\tNEGOTIATED\tBY\tATTORNEYS**
$ 45,000
Monthly Allowance
First\tpayment\tdue\tthe\tmonth\tfollowing\tthe\tsigning\tof\tthe\tlegal\tagreement\tby\t
both\tparties.
All\tsurrogacy\tcharges\tincurred\tprior\tto\tthe\tlegal\tcontracts\tbeing\tsigned\twill\tbe\t
reimbursed\timmediately\tafter\treceiving\treceipts,\tincluding\tIRS\tStandard\t
gas/mileage\treimbursements.
NOTE:\tNon-accountable\tmonthly\texpense\tallowance\tis\tintended to\tcover\t
misc\texpenses\trelating\tto\tthe\tsurrogacy\tarrangement\tsuch\tas\tgas/mileage\t
and\tmeals\tfor\tlocal\ttravel,\ttelephone\tcharges,\tpostage,\tfax\tcharges,\tnon￾prescription\tvitamin/supplements\tand\tover\tthe\tcounter\tproducts.\t\tThis\t
allowance\ttypically\tends\tone\tmonth\tafter\tbirth,\tor\twhen\tthe\tAgreement\tis\t
terminated.
If\tthe\tSurrogate\tis\trequired\tto\ttravel\tmore\tthan\t50\tmiles\tround-trip,\tshe\twill\t
be\tentitled\tto\tadditional\treimbursement\tunder\tthe\tTravel\tsection\tbelow.
$ 250/Month
Travel Fee\tEstimate
If\tthe\tSurrogate travels\tmore\tthan\t50\tmiles\tround-trip\tfrom\ther\thome\tfor\t
required\tactivities,\tin\taddition\tto\ther\tmonthly\texpense\tallowance\tshe\twill\tbe\t
reimbursed\tfor\ther\tmileage\tat\tIRS\tgas/mileage\tstandard\tat\tthe\ttime\tof\tthis\t
signing.
If\tthe\tSurrogate\tis\trequired\tto\tstay\tovernight,\tshe\twill\talso\tbe\treimbursed\tas\t
applicable\tfor\thotel,\tairfare,\tground\ttransportation,\tchildcare,\tmileage,\tparking,\t
toll\tfees,\tetc.\t\tAdditionally,\ta\tnon-accountable\t$75/day\tper\tperson\tmeal\t
allowance\twill\tapply\tto\tall\tdistance\ttravel.
$ 6000
Medical Insurance\tFee\tEstimate
Insurance\treview\tand\tMonitoring\teach\tcalendar\tyear
Premiums\t(if\tapplicable),\tCopays\tand\tDeductibles\t(if\tapplicable)
NOTE:\tThese\tfees\tare\tan\testimate\tbased\ton\tmonthly\tpremiums\tfor\t1\tyear\t
or\ta\tprivate\tpolicy.\t\tIf\tthe\tpolicy\tis\talready\tin\tplace,\tpayments\twill\tbegin\t
immediately\tafter\tsigning\tof\tthe\tagency\tAgreement\tand\tfunding\tof\tthe\t
Trust\tAccount.\t\tPayments\tend\tat\teither\t(a)\ttermination\tof\tthe\tAgreement\t
or\t(b)\t3\tmonths\tafter\tdelivery.\t\t
If\tthe\tpolicy\tis\tbeing\ttaken\tout\tat\ta\tfuture\tdate,\tpayments\twill\tbegin\ton\tfirst\t
billing\tcycle\tand\tcontinue\tfor\t3\tmonths\tafter\tdelivery.
If\tthe\tcarrier\tdrops\tor\tchanges\tduring\tthe\tnext\tinsurance\tapplication\t
period\tstarting\ton\tNovember\t15\teach\tcalendar\tyear,\ta\tnew\tpolicy\twill\tbe\t
taken\tout\tor\tan\toption\tto purchase\ta\tprivate\tpolicy\twill\tbe\toffered\tif\tthere\t
are\tno\tother\toptions.
$ 12,000
Life Insurance\tFee\tEstimate
One\tYear\tTerm\tLife\tInsurance\t($250,000.00)\tminimum\tto\t(1\tmillion\tmaximum)\t
to\tbe\ttaken\tout\tby\tIPs\tprior\tto\tembryo\ttransfer.\t\tLife\tinsurance\tpolicy\tamount\tto\t
be\tdetermined\tduring\tGCA\tnegotiations.
$ 700-$2500
Med Start Fee
Paid within 7 days of injectable medications
$ 500
Embryo Transfer Fee
Paid\twithin\t7\tdays\tof\tcompleted\tembryo\ttransfer. $ 1000
Mock Cycle Fee
Paid\tin\ttwo\tpayments\tat\tMed\tStart\tand\tMock\tTransfer\t(as\treferenced\tabove),\tor\t
all\tat\tonce\twithin\t7\tdays\tof\tmock\ttransfer\tdate.\tIf\tthe\tmed\tstart\tof\t$500\tand\tthe\t
embryo\ttransfer\tof\t$800\thave\talready\tbeen\tpaid,\tthis\tfee\tis\tconsidered\tearned.\t
Additional\t$1300\twill\tbe\tcollected\tfor\tthe\tactual\tcycle\tor\tif\tanother\tmock\tcycle\tis\t
required.\t
$500\tMed\tstart\t
$500\tMock\ttransfer\t&\tor\tsaline\t
insertion
Dropped\tCycle\tFee/Miscarriage\tFee
If\tcycle\tis\tcancelled\tdue\tto\tno\tfault\tof\tthe\tSurrogate,\tand\tshe\thas\talready\tbegun\t
taking\tInjectable\tMedication,\tor\ta\tmiscarriage\thappens\tdue\tto\tno\tfault\tof\tthe\t
surrogate.\tIf\tthe\tsurrogate\twas\talready\tpaid\ta\tmed\tstart\tor\tembryo\ttransfer\tfee,\t
that\twill\tbe\tdeducted\tfrom\tthis\tamount.
$ 500
Additional\tFetus\tFee
An\tadditional\t$\t\twill\tbe\tadded\tto\tthe\tSurrogate\tFee\tper\tadditional\t(viable)\tfetus.
$ 10,000
Invasive\tProcedure\tFee\tPer\tIncident:
D&C
Abortion/Termination
Amnio\tor\tCVS
Fetal\tReduction
Cerclage
$1000
Clothing\tAllowance\tFee
Payable\ton\tthe\tfirst\tof\tthe\tmonth\tfollowing\tthe\t14th week\tafter\tembryo\ttransfer.
$ 600\tsingleton
$ 800\ttwins
Surrogate\tSupport\tGroup\t
All\tSurrogates\tare\trequired\tto\tattend\ton-going\tmental\thealth\tsupport\tsessions\t
via\tvideo-conference\tled\tby\tan\tART-MHP\tevery\t6\tweeks.\tGC\twill\treceive\t$50\tfor\t
each\ttime\tof\tparticipation.\t\tMHP\twill\treceive\ta\tone\ttime\tpayment\tper\tJourney\t
from\tthe\tIP\tof\t$275.00
$1000
Ectopic\tSurgery\tFee $1000
Loss\tof\tOrgan\tFee $5000
Hysterectomy\tFee $5000
C-Section\tFee
Fee\tis\tto\tcover\tpain\tand\tsuffering.
$3000
House-Keeping\tFee/Childcare
For\tphysician-ordered\tor\tIP\trequested\trest\tONLY.\tChildcare\tcoverage\tapplicable\t
only\tabove\tand\tbeyond\twhat\tis\talready\tcovered\tby\tsurrogate.\t\tAmounts\t
determined\tin\tlegal\tcontract\tphase.
$\tAmount\tdetermined\tduring\tlegal\t
contract\tphase
Lost\tWages
Maternity\tLeave:\tThe\tmaximum\ttime\tthis\tbenefit\twill\textend\tis\t6\tweeks\tafter\t
vaginal\tdelivery,\tmiscarriage\tor\tabortion.\t\t
For\ta\tc–Section\tbirth,\tmaximum\ttime\tis\t8-weeks
For\tphysician-ordered\tbed-rest\t– lost\twages\tare\tlimited\tto\tthe\tnet\tlost\tearnings\t
after\tall\trequired\tdeductions,\tand\tonly\tthe\tamount\tnot\tpaid\tby\tState\tDisability\t
Insurance.\tSurrogate\tmust\tprovide\tthree\tmost\trecent\tpaycheck\tstubs\tto\tAgency\t
at\tthe\ttime\tof\tlegal\tcontract\tto\tqualify\tfor\tlost\twages.\t\t
Surrogate’s\tPartner\tmay\talso\tclaim\tlost\twages\tup\tto\ttwo\tweeks\tpost\tdelivery\t
unless\totherwise\tnegotiated\tin\tthe\tGCA.\t\tLast\ttwo\tpay\tstubs\tat\tthe\ttime\tof\tlegal\t
contract\tand\tproof\tof\ttime\toff\twill\tbe\trequired.
Disability\toptions\twill\tbe\tdiscussed\twith\tthe\tsurrogate\tin\tthe\tlegal\tcontract\t
phase\tto\tdetermine\tif\tit\tcan\tor\tmay\tbe\tused\tto\tcover\tany\tphysician\tordered\tbed￾rest\tor\tmaternity\tleave.
$\tTBD\t(surrogate\tand\tpartner\t
must\tsubmit\ttwo\tmost\trecent\tpay\t
stubs)
NOTE: Lost\twages\tcan\talso\tinclude (per\tcontract\tnegotiations): -Travel\tfor\tEmbryo\ttransfer. -Recovery\ttime\tduring\tCOVID. -If\tsurrogate\tis\tput\ton\tbedrest\tand\ther\tpartner\ttakes time\toff\tto\thelp\twith
childcare. -If\tsurrogate needs time\toff\tfor\tsurrogacy-related\tdoctor appointments.
Breast-Milk\tFee
Surrogate\tmay\tprovide\tbreast\tmilk\tat\t$350/week\tfor\tas\tlong\tas\tthe\tIntended\t
Parents\trequest\tand\tSurrogate\tagrees.
Pump\tand\tshipping\tsupplies\tmust\tbe\tsupplied\tby\tthe\tIntended\tParents.\t\t
Alternatively,\tSurrogate\tmay\tprovide\treceipts\tto\tthe\tAgency\tas\tapplicable\tfor\t
reimbursement.\t\t
$350/week\tplus\tsupplies\tand\t
shipping
Surrogate\tHealth and Wellness Family\tBenefit Package
The Gestational Carrier shall be entitled to receive a variety of supplemental
family benefits such as: date nights, family movie and/or dinner nights,\t
adventure day\ttickets, entertainment, wellness packages and gifts (etc).\t\t
Agency collects a fixed amount as identified in their cost sheet to\tIntended\t
Parents to cover this benefit and\tthe benefits to Gestational\tCarrier shall\tnot\t
exceed this amount. These\tsupplemental benefits are\tprovided at such times\t
and in such dollar amounts as determined in the sole discretion\tof the Agency,\t
but will not exceed the amount collected.`,

    `Surrogate Compensation and Benefit Package 代母薪资及福利
Please find below the breakdown of the known and possible expenses for the surrogate.
Base Compensation: 基本工资 $50,000.00
The base compensation is paid once the pregnancy is achieved. This is paid to cover the living 
expenses of the surrogate throughout the pregnancy. The base compensation is broken out into 
ten (10) equal payments and paid the first of the month throughout the pregnancy with final 
payment made within two weeks of delivery or discharge from the hospital. (Example 
$35,000.00 Base Compensation = Monthly Payment of $3,500.00). 
这部分基本工资在确认代孕妈妈怀孕后开始支付，直到生产后两周。按月付清。比如确认代孕妈
妈怀孕时是已怀孕两个月，那么准父母在此月就需要支付$4500.00 *2=$7000.00 ，剩余部分按每 月支付）。
Monthly Family Expense Allowance（Maternity Medical Appointment Allowance）:每月
家庭津贴（包括产检交通补贴） $5,000.00~$6,000.00
The monthly allowance is paid throughout the term of the Surrogacy Contract. This is paid to 
cover spouse lost wages for appointments or support, expenses such as parking fees, toll roads, 
faxing or printing expenses or phone charges as needed to complete the responsibilities as a 
surrogate. And also cover childcare as needed for the appointment, fuel and maintenance of the 
surrogate’s vehicle to ensure she has reliable transportation throughout the pregnancy. This fee 
will be paid at a rate of $500.00 per month for 10 months.
每月的津贴在整个代孕合同的期限内支付。这是支付给代孕妈妈因为她的伴侣在她代孕过程中对
她的帮助和支持所支付的一些费用，如停车费，过路费，传真、打印费用或电话费用等。也包括
了孕期的所有交通补贴费。这笔费用在整个怀孕过程中支付，每个月的费用为$\t500.00。
Injectable Medications Fee: 药物注射补偿费 $500.00
The surrogate will receive $500.00 for starting injectable medications (this includes the Lupron 
injections) at the start of the IVF Cycle.
代孕妈妈将获得$500,00 作为代孕妈妈在开始怀孕前需要注射药物（这包括醋酸亮丙瑞林注射）
的补偿费用。
Embryo Transfer Fee: 胚胎移植费补偿费 $1,000.00
The surrogate will receive $1,000.00 for each completed embryo transfer. This fee is to assist in 
covering any domestic help the surrogate will need for childcare, cooking, transportation or any 
other needs while the surrogate is on bed rest following the embryo transfer. This includes 
spouse lost wages. 
每一次胚胎移植成功后需要支付给代孕妈妈$1,000.00\t的补偿费，以补贴她们需求额外请人照顾她
们自己的孩子，做饭，交通及其他因为她们在这段时间需要卧床休息而产生的部分费用。包括在
此期间她们的伴侣的工资损失费。
Maternity Clothing Allowance: 孕妇服装津贴 $800.00 or $1000
The surrogate will receive $800.00 for maternity clothing for a singleton pregnancy (this 
increases by $200.00 if she is pregnant with multiples). 
单胎服装津贴为$800.00，每多一胎，服装津贴增加 $200.00。
Surrogate Compensation and Benefit Package 代母薪资及福利
Third Trimester Childcare and Housekeeping Allowance: $3,000~$4,000 ($1,000/month) 
孕后期家庭津贴：在怀孕的最后三个月，准父母需要支付代孕妈妈每个月$1,000 的孕后期家庭津
贴，以补贴她们由于怀孕后期对生活产生不便而需要的额外家庭支出。至少需要支付 3 个月。
Possible Fees:可能产生的费用
Since every pregnancy is different, there are items that may be needed that we are not able to 
predict. Please find a list of items below, which may or not be needed, but those you should be 
aware of:
因为每一个妊娠是不同的，有些费用是有可能需要的，但我们无法预测的。详见下面的清单
Multiple Pregnancy Fee: $5,000.00
多胎妊娠费：如果需要代孕妈妈代孕双胞胎而额外支付的补贴费。
Full Participation Bonus: $500.00
全勤奖金：代孕妈妈在整个怀孕过程中尽了最大努力，履行了她所有的义务，并在整个怀孕过程
中服从医生指示，按时出席每次产检。
Dropped Cycle Fee: $500.00
代孕妈妈已经开始用药准备怀孕，准父母要求取消怀孕，需要支付给代孕妈妈的补偿费。
Mock Cycle Fee: $250.00
代孕妈妈由于使用药物而导致子宫内膜增厚，需要支付给代孕妈妈的补偿费
Invasive Procedure Fees: 侵入性手术费 See below for type 详见以下类型
Please find below a list of invasive procedures and the fee she will receive for undergoing each 
should they be necessary.
● D&C: $500 D&C 扩张和刮宫术
● Amnio or CVS: $500 (for each needle) 羊水穿刺每一次的费用
● Fetal Reduction: $1000 减胎每一次的费用
● Ectopic Pregnancy: $500 异位妊娠
● Cerclage Placement: $1,000 环扎放置的费用
● Abortion/Termination: $1,000 堕胎、终止妊娠的费用
C-Section Fee: $3,500.00
如果是破腹产，需要支付给代孕妈妈的补偿费。
Hysterectomy: $5,000.00
如果代孕妈妈需要进行子宫切除手术，准父母需要支付给代孕妈妈的补偿费
Surrogate Compensation and Benefit Package 代母薪资及福利
Breast Milk Pumping Fee: $200.00/Week
如果需要代孕妈妈对新生儿进行母乳喂养的，准父母需要支付给代孕妈妈每周$200.00 的挤奶费用。
（不是代孕妈妈直接母乳喂养，而是代孕妈妈用吸奶器把母乳吸出来，用奶瓶喂给宝宝的。）
Bed Rest Lost Wages (physician ordered) Varies
如果医生认为代孕妈妈需要卧床休息，准父母会需要额外支付相关补偿。
Bed Rest Childcare/Housekeeping Varies
准父母需要支付的代孕妈妈在卧床期间所需要的一些家政服务的补贴。
Medical Insurance Costs to Intended Parents:
Your surrogate will apply for an individual insurance policy to cover the prenatal care, delivery 
and post-partum care during the surrogacy. The premiums and deductibles for this coverage 
vary, but generally are $400 to $500 per month. Expect that medical insurance co-pays to be as 
high as $7000. We will work with the surrogate to ensure she has selected a policy, which will 
cover the expenses at the least cost to you. 
您的代孕妈妈将会需要申请个人医疗保险覆盖代孕期间的产前护理，分娩和产后护理。保险费和
免赔额会有所不同，每月的保险费一般为$400 到$\t 500。预计，共需支付的医疗保险费为$7000
左右。我们将配合您与代孕妈妈交流，以确保可以帮助您选择到一个性价比都比较合适的医疗保
险。
Life Insurance 人寿保险
Once the pregnancy is achieved, the surrogate will obtain a life insurance policy that will cover a benefit 
of $250,000.00 should she lose her life as a result of the pregnancy. The cost of this policy varies, 
however we have found that most policies are approximately $500.00 to $1,000.00.
一旦代孕妈妈被确认怀孕，她将需要获得一个人寿保险单。如果代孕妈妈因为怀孕而去世，这份
保险将可获得$250,000.00 赔额，大概需要支付的保险费用约为$500.00 至$1,000.00`,

    `Surrogate Compensation and Benefit Package
(Experienced Surrogate)
Please find below the breakdown of the known and possible expenses for Mary. 
Base Compensation: $55,000.00
The base compensation is paid once the pregnancy is achieved. This is paid to cover the living 
expenses of the surrogate throughout the pregnancy. The base compensation is broken out into 
ten (10) equal payments and paid the first of the month throughout the pregnancy with final 
payment made within two weeks of delivery or discharge from the hospital. (Example $55,000.00 
Base Compensation = Monthly Payment of $5,500.00).
Monthly Family Expense Allowance: $3,500.00
The monthly allowance is paid throughout the term of the Surrogacy Contract. This is paid to 
cover spouse lost wages for appointments or support, expenses such as parking fees, toll roads, 
faxing or printing expenses or phone charges as needed to complete the responsibilities as a 
surrogate. This fee will be paid at a rate of $350.00 per month for 10 months.
Injectable Medications Fee: $500.00
The surrogate will receive $500.00 for starting injectable medications (this includes the Lupron 
injections) at the start of the IVF Cycle.
Embryo Transfer Fee: $1,200.00
The surrogate will receive $1,200.00 for each completed embryo transfer. This fee is to assist in 
covering any domestic help the surrogate will need for childcare, cooking, transportation or any 
other needs while the surrogate is on bed rest following the embryo transfer. 
Maternity Clothing Allowance: $800.00 or $1000
The surrogate will receive $800.00 for maternity clothing for a singleton pregnancy (this increases 
by $200.00 if she is pregnant with multiples). 
Maternity Medical Appointment Allowance: $1500.00 estimated
The surrogate will be paid a medical allowance of $100.00 for the initial medical screening 
appointment and $50.00 for each ongoing prenatal care appointment in the Surrogates immediate 
area. For appointments outside of the surrogates residing city, the surrogate will be paid $100.00 
for each of these appointments. This payment will cover childcare as needed for 
the appointment, fuel and maintenance of the surrogate’s vehicle to ensure she has reliable 
transportation throughout the pregnancy. 
Third Trimester Childcare and Housekeeping Allowance: $3000 (3 months at $1000) 
This is a non-accountable allowance to provide the Surrogate with additional rest during the Third 
Trimester. The surrogate can select the person(s) she wishes to provide childcare and 
housekeeping throughout the third trimester. 
Surrogate Compensation and Benefit Package
Mary R. (Experienced Surrogate)
Possible Fees:
Since every pregnancy is different, there are items that may be needed that we are not able to 
predict. Please find a list of items below, which may or not be needed, but those you should be 
aware of:
Multiple Pregnancy Fee: $8,000.00
Full Participation Bonus: $1,000.00
Dropped Cycle Fee: $ 500.00
Mock Cycle Fee: $ 250.00
Invasive Procedure Fees: See below for type
Please find below a list of invasive procedures and the fee she will receive for undergoing each 
should they be necessary.
● D&C: $500
● Amnio or CVS: $1,000 (for each needle)
● Fetal Reduction: $1,500 (for each fetal sac)
● Ectopic Pregnancy: $500
● Cerclage Placement: $1,000
● Abortion/Termination: $2,000
C-Section Fee: $3,500.00
Hysterectomy: $5,000.00
Breast Milk Pumping Fee: $200.00/Week
Bed Rest Lost Wages (physician ordered) Varies *
Bed Rest Childcare/Housekeeping Varies
*Surrogate must apply for State Disability for Lost Wages. The IP will be responsible for the
difference between what State Disability pays and her regular take home pay up to the maximum of 
$250.00 per week.
Life Insurance
Once the pregnancy is achieved, the surrogate will obtain a life insurance policy that will cover a benefit of 
$250,000.00 should she loose her life as a result of the pregnancy. The cost of this policy varies, however 
we have found that most policies are approximately $500.00 to $750.00.`,

    `Main PregnancyCompensation $ 50,000.00 A singleton pregnancy payment is made at the first of the month following the first ultrasound confirming a fetal heartbeat. Compensation is paid over 10 installments of $ 5,0000 per month. Monthly non-accountable allowance $300/Month (est. for 12 months) Includes: food, local travel, phone, internet, toll and parking expenses. Paid at signing of legal contracts $300/month estimated 12 (twelve) months Multiple Pregnancy Compensation $7,000 In the event the surrogate becomes pregnant with more than one fetus, an additional compensation of $7,000 will be paid per fetus. The multiples payment is made at the first of the month following the 20th gestational week of pregnancy. Compensation is paid in 5 installments. Injection Medication Start Fee $600 Surrogate will be entitled to a medication start fee of $600 upon the start of cycle medications excluding birth control pills and a mock cycle. Fee is paid within 10 days of the start of medication and is paid per cycle attempt. Maternity clothing allowance $800 Paid once at 15 weeks of pregnancy +$200 for multiples. Wellness Benefit Program $600 $600 Total amount paid during pregnancy for health and wellness extras to include specialty supplements/ prenatal massages. Housekeeping $75/week Allowance starts at 28 weeks of pregnancy for housekeeping reimbursement of $75 a week (max $900.) Contract Signing Bonus $500
Zoho Sign Document ID: ADGSMXDSHVKN6AXRIXJE6THD-CUIJ-0UAUMXEYPN5T8
2 Embryo Transfer Fee $1000 Surrogate will receive a $1000 fee for a completed embryo transfer. This fee includes childcare and housekeeping expenses. Fee is paid within 10 days after the embryo transfer and is paid per cycle attempt. Lost wages and mileage reimbursement for the transfer are not included in the fee. Travel Reimbursement TBD If the surrogate travels over 25 miles or is required to board an aircraft for travel for any reason, the following will apply. ∙ Mileage is reimbursed starting at mile 26 round trip at $.58 per mile and surrogate must showmaps. ∙ Reasonable Hotel Reimbursement (if required for travel or physician) maximum is $250 per night. ∙ Ground Transportation (rental car or Uber or equivalent with a maximum of $75 per day which includes gasoline, parking, insurance and tolls.) Receipts required
Zoho Sign Document ID: ADGSMXDSHVKN6AXRIXJE6THD-CUIJ-0UAUMXEYPN5T8
3 ∙ Non-Accountable Food Allowance of $50 per person per day for surrogate and one companion, when surrogate is required to be away from home 8 or more hours. Air travel and hotel stays will be booked and managed directly through Patriot Conceptions. Ground transportation will be paid by the surrogate and reimbursed receipts required. Evaluation/Canceled Cycle $500 In the event that the surrogate is required to do a mock cycle or the surrogate's embryo transfer is canceled after the start of estrogen or progesterone at no fault to the surrogate, she is entitled to $500. Invasive Procedure $500 to $7,000 The surrogate is paid the following for each procedure, and a physician's note may be required in order to be reimbursed for any other procedure not listed below. ∙ Fetal reduction/Termination/D&E or D&C up to 13 weeks $1,500 ∙ Fetal reduction/Termination/D&E or D&C after 13 weeks $2,500 ∙ Ectopic/Tubal Pregnancy Surgery $1,000 ∙ CVS/Amniocentesis Hysteroscopy Cervical Cerclage Uterine Biopsy $500 ∙ Loss of Ovary / Fallopian Tube (per) $2,500 ∙ Loss of Reproductive Organs (Half Hysterectomy) $3,500 ∙ Loss of Reproductive Organs (Full Hysterectomy) $ 7,000 ∙ C-Section Delivery $3,000 Bed Rest/Activity Restriction (Physician Order Required) $250/Week In the event that the surrogate is ordered to remain on bed rest or restricted activity, a non-accountable $250 per week fee will be paid to the surrogate to cover additional childcare, housekeeping, and miscellaneous
Zoho Sign Document ID: ADGSMXDSHVKN6AXRIXJE6THD-CUIJ-0UAUMXEYPN5T8
4 expenses associated with bed rest. Surrogate must provide a physician's note stating she is to be on bed rest or restriction of duties and a start date. Breast Milk $300/Week If the surrogate is willing to pump her breast milk and the intending parent(s) chose to accept, the surrogate will be reimbursed $300 per week plus the cost of pumping/shipping supplies. Receipts are required for purchased pumping supplies and shipping expenses. Fee will be paid with surrogate's monthly expense reimbursement. Life Insurance TBD Surrogate will be provided with a $250,000, 18-month term life insurance policy after confirmation of pregnancy by heartbeat ultrasound. The intending parent(s) will have $100,000 of coverage on the same term life policy. Health Insurance TBD Surrogate will be enrolled into a plan to cover the surrogacy pregnancy if they do not have a policy that covers surrogacy with the assistance of Patriot conceptions and a licensed insurance broker. The intending parent(s) are responsible for all costs related to the policy including but not limited to premiums, co-pays, co-insurance, shared costs, deductibles, out-of-pocket expenses and prescriptions. If the surrogate has insurance that covers surrogacy, then she will be reimbursed the cost of the monthly premiums starting at the 1st of the month following the signing of contracts. The insurance will stay in effect for 3 months after the delivery or 6 months in the event of complications related to the pregnancy or delivery. Infectious disease (Your surrogate will be compensated an additional $5,000.00 in the event the intended parents are carriers of any infectious disease. All parties will be appropriately consulted by medical professionals of the risks associated) Lost Wages (Net Hourly Rate) TBD If the surrogate is employed at the time of the matching with the intending parent(s), the surrogate is eligible for lost wages for actual time off to attend IVF and specialty appointments only after her initial medical clearance appointment by the IVF physician. The surrogate is not paid lost wages for routine OB appointments. If the surrogate is ordered to no longer work or be placed on bed rest/restricted activity, she is entitled to lost
Zoho Sign Document ID: ADGSMXDSHVKN6AXRIXJE6THD-CUIJ-0UAUMXEYPN5T8
5 wages. Lost wages are paid for 4 weeks post vaginal delivery and 6 weeks post cesarean delivery. The surrogate must file for state disability and the intending parent(s) are responsible for the weekly net wage after state disability. In addition to any state disability grace period. A current paycheck stub will be required at the time of legal contracts. In the event of an employment change paid at a higher rate, no changes can be made. The surrogate's spouse or companion will receive a flat rate of $500 per week. If a surrogate is unemployed, lost wages will not apply for her only.`,

    ` Surrogate BenefitPacket
Base Compensation
Base compensation is divided into 10 payments, first payment payable month
following Heartbeat confirmation:
California Surrogate Base Compensation: $45,000
Experience Surrogate Bonus Compensation: $10,000
Monthly Allowance
Payable month following Legal Clearance up to 3months post-delivery:
Non-Accountable Monthly Expenses: $300
Beginning month following twin pregnancy confirmation:
Additional Monthly Allowance for Twins: $200
Bonus Compensation
Below are Paid on Reimbursement sheet due 2x/month:
Payable within 15 days from occurrence:
Completed Embryo Transfer $1,000
Confirmation of Positive HCG $500
Confirmation of Fetal Heartbeat $500
Payable at 16w gestation:
Maternity Clothing Allowance Singleton $800
Maternity Clothing Allowance Twins $1,000
Divided into 5 payments beginning at 20 weeks gestation:
Multiple Pregnancy/Deliver Twins $5,000
Paid by Agency once legally cleared:
Event Attendance $100/each
Inconvenience Reimbursement
Paid on Reimbursement sheet due 2x/month:
MileageReimbursement:
0-99 miles Included in monthly
allowance
100-199 miles $50 flat fee
200-299 miles $100 flat fee
300+ $200 flat fee
2 INITIALS
Inconvenience Reimbursement Continued….
Paid on Reimbursement sheet due 2x/month:
Travel Expenses Hotel/Airfare: Actual Cost
Meal Allowance Surrogate and 1 companion: $65 per person per day
Surrogate Wage Loss (provide 3 paystubs): GrossHourlyRate
CompanionWageLoss: FlatDailyRate $125
Bed Resting/Child Care: Actual cost up to $100/day or $300/week
Cancelled/Mock Cycle Fee: $500
Pump Breast Milk: $250/Week
Invasive Procedure Compensation
Below are Paid on Reimbursement sheet due 2x/month:
Payable within 15 days from occurrence:
Hysteroscopy / Endometrial Biopsy: $1,000
D&C/CVS/Amniocentesis: $1,000
Fetal Reduction: $1,000
Cerclage: $1,000
Abortion/Termination: $4000
Miscarriage less then 10w: $500
Cesarean Section: $4,000
Ectopic Pregnancy: $3,000
Loss of tube and/or ovary: $3,000
Loss of uterus (hysterectomy): $10,000
Other Benefits
Life Insurance Up to $250,000 Premium – based on qualification
Medical Insurance: Actual Cost
Psychological Support as needed up to 3mo post delivery: $2,000Value
24/7 Emergency Help: Actual Value
Nutritional Counseling (if required during pregnancy): Actual Value`,

    `1. Surrogate Base Compensation:                                                                                              $ 45,000
Paid out in 10 consecutive monthly installments each in the amount of Four Thousand Five
Hundred ($4,500.00), as long as surrogate is pregnant with a live fetus. The first installment is due
on the 1st of the month following confirmation of fetal heartbeat, providing the surrogate is still
pregnant with a live fetus on that date. All subsequent monthly installments, in the amount of
Four Thousand Five Hundred ($4,500.00),shall be paid to the Surrogate on or about the first (1st)
day of each successive calendar month thereafter so long as the Surrogate is Pregnant, or until
the entire sum of Forty­Five Thousand Dollars ($45,000.00) has been paid in full. If the surrogate
is confirmed pregnant by positive HCG beta but no fetal heartrate is found at first ultrasound,
surrogate shall receive a one­time payment of Five Hundred Dollars ($500) in lieu of other
payments listed above.
Should Surrogate give Birth beginning thirty (30) weeks from the date of the Embryo Transfer
Procedure (twenty­six (26) weeks for multiples), Surrogate will be entitled to receive the
remaining balance of the Forty­Five Thousand Dollars ($45,000.00) within fourteen (14) days
after the Birth, even if such Child is not born alive or does not survive the hospital stay at the
time of the Birth.  
Surrogate Name: __
B_________________________________________   
Doc ID: 7cfdf8f13f6e50b80ef59278a23467beedaa7625
Should Surrogate give birth or have a Miscarriage or Abortion on or after 16 weeks from the
date of the Embryo Transfer Procedure and prior to reaching thirty­two (30) weeks from the
date of the Embryo Transfer Procedure (twenty­eight (26) weeks for multiples), Surrogate shall
be entitled to her next scheduled monthly payment of Four Thousand Five Hundred Dollars
($4,500.00) within fourteen (14) days after the Birth, Miscarriage or Abortion.  
Should a Miscarriage or a physician­recommended Abortion occur prior to Surrogate reaching
the sixteenth (16th) week after the Embryo Transfer Procedure, Surrogate shall only be entitled
to the payments already received or due to her under this Section, plus an additional pro­rated
amount, if any, from the date of the last payment under this Section to the date of the Abortion
or confirmation of Miscarriage by IVF Physician or Obstetrician.  
2. Monthly Expense Allowance:                                                                                                               $ 300  
Non­accountable monthly expense allowance is intended to cover all miscellaneous expenses
relating to the surrogacy arrangement, exceptfortravel as delineated in your contract, prescriptions
and medical co­payments and deductibles.   
Ifsurrogate is required to travel an excess of 55 miles round trip from her home, surrogate shall be
reimbursed for expenses as delineated in her contract.   
Thisfee shall begin the 1st of themonth afterthe contract has been executed between the surrogate
and the intended parents and continue until either termination of the contract by either party or
delivery of the baby. Surrogate shall receive her monthly allowance for the month of delivery with
her final payment.
3. Medication Start Fee:                                                                                               $ 1,000  
Surrogate shall receive a non­accountable reimbursement of One Thousand Dollars ($1,000.00)
each time for starting any transfer cycle hormonal medications, payable within 14 days following
start of injectable medications OR in the event of a cycle cancelation by the IVF physician, SO
LONG AS she follows dosages as protocol EXACTLY AS OUTLINED BY THE DOCTOR (including birth
control). In the case of a canceled cycle due to surrogate’s inability to follow medical direction,
the surrogate shall no longer be entitled to receive this fee.
4. Embryo Transfer fee (per completed transfer procedure):                                            $ 1,000
Surrogate shall receive, the non­accountable amount of One Thousand Dollars ($1,000.00) for
each IVF Embryo Transfer Procedure that the Surrogate undergoes. Payment hereunder shall be
made on the first day of the month following each such transfer. The payment provided for herein
shall constitute payment in full to the Surrogate Couple for lost wages, childcare, housekeeping,
local mileage, tolls, and parking costs and expenses, if any, paid and/or incurred by the Surrogate
Doc ID: 7cfdf8f13f6e50b80ef59278a23467beedaa7625
in connection with her undergoing an IVF Embryo Transfer Procedure, and compensation to the
Surrogate for the routine mandatory bed­rest period for the day of the IVF Embryo Transfer  
Procedure, and for up to two (2) additional prescribed days thereafter. Any prescribed bed rest
beyond said three (3) day period (i.e., inclusive of the day of the transfer) may entitle the
Surrogate to additional reimbursements for lost wages, childcare and housekeeping, if any.
5.  Pregnancy Confirmation fee:                                                                                               $ 1,000
The Intended Parent shall pay the Surrogate One Thousand Dollars ($1,000.00) on the first day
of the month following confirmation of Pregnancy by detection of fetal heartbeat.
6.    Dropped Cycle fee:                                                                                                                           $ 500  
In the event cycle is cancelled for which the Surrogate has taken cycle medications (excluding
birth control pills), the Surrogate shall be paid the amount of Five Hundred Dollars ($500.00) so
long as said cancellation was not caused in whole, or in part, by an intentional or negligent act or
omission of the Surrogate.  
7.   Maternity Clothing Allowance:                                                      $800 (singleton)/$ 1,000 (twins)  
If the Surrogate is still Pregnant with at least one (1) live fetus upon completing the fourteenth
(12th) week of gestational pregnancy, then the Intended Parents shall pay, and the Surrogate
shall receive, the non­accountable amount of Eight Hundred Dollars ($800.00) as a maternity
clothing reimbursement, payable on the first (1st) day of the following month. In the event the
Surrogate miscarries, or the pregnancy is otherwise terminated, after she receives the maternity
clothing reimbursement herein and the Parties elect to undergo another IVF Embryo Transfer
Procedure that results in a pregnancy, viable or not, the Intended Parents shall not be obligated
to pay to the Surrogate any further sums as and for a maternity clothing reimbursement.  
8.  Invasive Procedure Inconvenience Fee:                                          $ 1,000 (unless otherwise noted)   
a)  D&C (except when done as part of any other procedure listed below)   
b)  Abortion/Termination  
c)  Amniocentesis or CVS (per needle insertion)   
d)  Fetal Reduction (per fetal sac)  
Doc ID: 7cfdf8f13f6e50b80ef59278a23467beedaa7625
e)  Ectopic Pregnancy   
f)  Cerclage   
g) Hysterectomy (partial or full) ($8,000)                                                                                            
h) Emergency Cesarean Section ($4,000); Planned Cesarean Section ($2,500)    
9. Multiple Gestation Fee:                                                                                                                     $6,500                            
If upon concluding the sixteenth 16th week of gestational pregnancy, the Surrogate is confirmed
pregnant with two live fetuses, then the Intended Parents shall pay additional living expense
reimbursement to the Surrogate up to the amount of Six Thousand Five Hundred Dollars
($6,500.00), as follows: (1) the amount of One Thousand Dollars ($1,000.00) on the first (1st)
day of the calendar month following the 12th week of pregnancy; (2) the sum of One Thousand
Dollars ($1,000.00) payable on the same day of every month thereafter so long as Surrogate is
Pregnant with two (2) fetuses through the date of the Birth of the Child; and (3) a lump sum
amount within fourteen (14) days of the Birth of the Child to make the total amount paid to the
Surrogate under this provision equal the sum of Six Thousand Five Hundred Dollars ($6,500.00)
10.   Housekeeping Allowance:                                                                                                          $ 80/time
Commencing the third (3rd) trimester (28 weeks) of Pregnancy herein and continuing thereafter
for each week that the Surrogate is Pregnant through the date of the Birth of the Child, the
Surrogate shall be reimbursed monthly up to Eighty Dollars ($80.00) per calendar week for
housekeeping allowance.
11. Insurance Company:                                                                                            $ Varies /monthly
Premiums to be paid by:    Intended Parent(s)            Surrogate
You will be required to submit a copy of your policy for a review of coverage and benefits.  
12. One Year Term Life Insurance:                                                                    ($250,000 Benefit)  
13.  Surrogate Lost Wages:  
Intended Parents shall compensate Surrogate for net lost earnings after all deductions. Surrogate
must submit a disability claim for lost earnings in excess of seven consecutive days in order to
receive any reimbursement for lost wages.  Proper documentation of lost earnings, in the form of
pay stubs or bank records, from the prior 8 weeks of employment are to be submitted along with
Doc ID: 7cfdf8f13f6e50b80ef59278a23467beedaa7625
any request. If ineligible for State Disability Insurance, maximum reimbursed wages will be $250
per week. Eligible lost earnings are asfollows:  
a)  Up to 5 days for IVF doctor visits prior to the confirmation of pregnancy if she is working full
time during normal business hours;  
b)  Restriction from work/bed rest as ordered by treating physician after a pregnancy is achieved;  
c)  Maternity leave up to 6 weeks after vaginal delivery or 8 weeks after C­section delivery.  
Note: Any updates or changes to employment must be provided immediately for verification or
approval. Please note that employment status is a major factor in selection for many Intended
Parents and a change in employment status may affect any potential or pending match.  
Note: Surrogate’s embryo transfer fee is intended to reimburse her for any lost wages, and
miscellaneous expenses such as childcare or housekeeping as a result of bed rest due to the
embryo transfer.  
Surrogate Currently Employed? YES    NO   
Eligible for Disability Benefits? YES    NO
Net Hourly Salary: $_________  
Hours per pay period: _________  
14.  Spouse Lost Wages:  
Intended Parents shall compensate Surrogate for her husband’s net lost earnings after all
deductions. Payable at the Spouse/Significant Other’s confirmable net rate of pay up to a
maximum of $1,500 total reimbursement of lost wages paid for the duration of the pregnancy for
your Spouse/Other to    attend non­routine, medical appointments, procedures and/or birth.
Documentation will be required.
15.  Physician Ordered (Bed Rest or Restricted Physical Activity):      
Housekeeping Expensesif OB/IVF physician confirmsin writing that Surrogate is unable to perform
normal housekeeping chores during the pregnancy. Actual Housekeeping Expenses shall be
Doc ID: 7cfdf8f13f6e50b80ef59278a23467beedaa7625
reimbursed to Surrogate and shall not exceed $80 per week. This Housekeeping Expense shall be
paid in lieu of the Housekeeping Allowance referenced above in section 10.  
Childcare Expenses if OB/IVF physician confirms in writing that Surrogate is unable to care for the
daily needs of her child(ren) during the pregnancy. Actual childcare expenses shall be reimbursed
to the Surrogate and shall not exceed $80 per day up to a maximum of 3 days per week.  
The maximum time this benefit will extend is 6 weeks after a vaginal delivery, miscarriage or
abortion (after 12 weeks’ gestation), or 8 weeks after a C­Section birth.  
Note: Surrogate’s embryo transfer fee is intended to reimburse her for any lost wages, and
miscellaneous expensessuch as childcare or housekeeping because of bed rest due to the embryo
transfer.  
16. Breast Milk Pumping:   $300  
Per complete week of pumping, paid out monthly on the 1st of the month.
17. Travel:
Surrogate shall be reimbursed for actual Travel Expenses for all travel over 55 miles round­trip, to
include: childcare; mileage; parking; toll fees; hotel; airfare; etc. Surrogate will be required to
provide receipts. The surrogate shall receive a daily food and beverage allowance of $80 for each
day she is away from home, or $110 per day if she brings a travel companion.
***The Surrogate must provide receipts no later than the 20
th of the month to receive
reimbursement by the first of the following month. ***
***If any event listed above occurs AFTER the 25th of the calendar month, please allow up to a
week to process the payment from the escrow account. ***
***This compensation package is intended to disclose the amountsthe surrogate will be entitled
to receive throughout the surrogacy process, and for the surrogate to acknowledge that
she agrees to the above compensation. It is not legally binding. All payments will be made
according to your final GESTATIONAL CARRIER AGREEMENT (CONTRACT). ***`,

    `Surrogate Compensation Package
Please read the benefit package carefully before signing it. The amounts listed in this
compensation package will be reflected in your final legal Gestational Carrier Agreement.
1. Surrogate Base Compensation: $ 45,000
Paid out in 10 consecutive monthly installments each in the amount of Four Thousand Five
Hundred Dollars ($4,500.00), aslong assurrogate is pregnant with a live fetus. The first installment
is due on the 1st of the month following confirmation of fetal heartbeat, providing the surrogate is
still pregnant with a live fetus on that date. All subsequent monthly installments, in the amount of
Four Thousand Five Hundred Dollars ($4,500.00), shall be paid to the Surrogate on or about the
first (1st) day of each successive calendar month thereafter so long as the Surrogate is Pregnant,
or until the entire sum of Forty Five Thousand Dollars ($45,000.00) has been paid in full. If the
surrogate is confirmed pregnant by positive HCG beta but no fetal heartrate is found at first
ultrasound, surrogate shall receive a one time payment of Five Hundred Dollars ($500) in lieu of
other payments listed above.
Should Surrogate give Birth beginning thirty (30) weeks from the date of the Embryo Transfer
Procedure (twenty six (26) weeks for multiples), Surrogate will be entitled to receive the
remaining balance of the Forty Five Thousand Dollars ($45,000.00) within fourteen (14) days
after the Birth, even if such Child is not born alive or does not survive the hospital stay at the
time of the Birth.
Surrogate Name: _____E_______________________________
Doc ID: 2ef384d6a5b7dd0125fbb1e8279ee34855431081
Should Surrogate give birth or have a Miscarriage or Abortion on or after 16 weeks from the
date of the Embryo Transfer Procedure and prior to reaching thirty (30) weeks from the date of
the Embryo Transfer Procedure (twenty six (26) weeks for multiples), and the child (or children)
does not survive, Surrogate shall be entitled to her next scheduled monthly payment of Four
Thousand Five Hundred Dollars ($4,500.00) within fourteen (14) days after the Birth,
Miscarriage or Abortion. However, if the child is born prior to reaching 30 weeks from date of
embryo transfer, and the child survives hospital discharge, surrogate shall be entitled to her
remaining base compensation within 14 days of the child/children’s discharge.
Should a Miscarriage or a physician recommended Abortion occur prior to Surrogate reaching
the sixteenth (16th) week after the Embryo Transfer Procedure, Surrogate shall only be entitled
to the payments already received or due to her under this Section, plus an additional pro rated
amount, if any, from the date of the last payment under this Section to the date of the Abortion
or confirmation of Miscarriage by IVF Physician or Obstetrician.
2. Monthly Expense Allowance:  $ 300
Non accountable monthly expense allowance is intended to cover all miscellaneous expenses
relating to the surrogacy arrangement, exceptfortravel as delineated in your contract, prescriptions
and medical co payments and deductibles.
Ifsurrogate is required to travel an excess of 55 miles round trip from her home, surrogate shall be
reimbursed for expenses as delineated in her contract.
Thisfee shall begin the 1st of themonth afterthe contract has been executed between the surrogate
and the intended parents and continue until either termination of the contract by either party or
delivery of the baby. Surrogate shall receive her monthly allowance for the month of delivery with
her final payment.
3. Injectable Medication Compensation: $ 1,000
Surrogate shall receive a non accountable reimbursement of One Thousand Dollars ($1,000.00)
each time for starting any transfer cycle hormonal medications, payable within 14 days following
start of injectable medications OR in the event of a cycle cancelation by the IVF physician, SO
LONG AS she follows dosages as protocol EXACTLY AS OUTLINED BY THE DOCTOR (including birth
control). In the case of a canceled cycle due to surrogate’s inability to follow medical direction,
the surrogate shall no longer be entitled to receive this fee.
4. Embryo Transfer Compensation (per completed transfer procedure): $ 1,000
Surrogate shall receive, the non accountable amount of One Thousand Dollars ($1,000.00) for
each IVF Embryo Transfer Procedure that the Surrogate undergoes. Payment hereunder shall be
made on the first day of the month following each such transfer. The payment provided for herein
Doc ID: 2ef384d6a5b7dd0125fbb1e8279ee34855431081
shall constitute payment in full to the Surrogate Couple for lost wages, childcare, housekeeping,
local mileage, tolls, and parking costs and expenses, if any, paid and/or incurred by the Surrogate
in connection with her undergoing an IVF Embryo Transfer Procedure, and compensation to the
Surrogate for the routine mandatory bed rest period for the day of the IVF Embryo Transfer
Procedure, and for up to two (2) additional prescribed days thereafter. Any prescribed bed rest
beyond said three (3) day period (i.e., inclusive of the day of the transfer) may entitle the
Surrogate to additional reimbursements for lost wages, childcare and housekeeping, if any.
5. Heartbeat Confirmation Bonus: $ 1,000
The Intended Parent shall pay the Surrogate One Thousand Dollars ($1,000.00) on the first day
of the month following confirmation of Pregnancy by detection of fetal heartbeat.
6. Dropped Cycle Compensation: $ 500
In the event cycle is cancelled for which the Surrogate has taken cycle medications (excluding
birth control pills), the Surrogate shall be paid the amount of Five Hundred Dollars ($500.00) so
long as said cancellation was not caused in whole, or in part, by an intentional or negligent act or
omission of the Surrogate.
7.  Maternity Clothing Allowance: $800 (singleton)/$ 1,000 (twins)
If the Surrogate is still Pregnant with at least one (1) live fetus upon completing the fourteenth
(12th) week of gestational pregnancy, then the Intended Parents shall pay, and the Surrogate
shall receive, the non accountable amount of Eight Hundred Dollars ($800.00) as a maternity
clothing reimbursement, payable on the first (1st) day of the following month. In the event the
Surrogate miscarries, or the pregnancy is otherwise terminated, after she receives the maternity
clothing reimbursement herein and the Parties elect to undergo another IVF Embryo Transfer
Procedure that results in a pregnancy, viable or not, the Intended Parents shall not be obligated
to pay to the Surrogate any further sums as and for a maternity clothing reimbursement.
8. Invasive Procedure Inconvenience Fee: $ 1,000 (unless otherwise noted)
a) D&C (except when done as part of any other procedure listed below)
b) Abortion/Termination
c) Amniocentesis or CVS (per needle insertion)
Doc ID: 2ef384d6a5b7dd0125fbb1e8279ee34855431081
d) Fetal Reduction (per fetal sac)
e) Ectopic Pregnancy
f) Cerclage
g) Hysterectomy (partial or full) ($8,000)
h) Emergency Cesarean Section ($4,000); Planned Cesarean Section ($2,500)
i) Mock Cycle
9. Multiple Gestation Fee: $6,500
If upon concluding the sixteenth 16th week of gestational pregnancy, the Surrogate is confirmed
pregnant with two live fetuses, then the Intended Parents shall pay additional living expense
reimbursement to the Surrogate up to the amount of Six Thousand Five Hundred Dollars
($6,500.00), as follows: (1) the amount of One Thousand Dollars ($1,000.00) on the first (1st)
day of the calendar month following the 12th week of pregnancy; (2) the sum of One Thousand
Dollars ($1,000.00) payable on the same day of every month thereafter so long as Surrogate is
Pregnant with two (2) fetuses through the date of the Birth of the Child; and (3) a lump sum
amount within fourteen (14) days of the Birth of the Child to make the total amount paid to the
Surrogate under this provision equal the sum of Six Thousand Five Hundred Dollars ($6,500.00)
10. Housekeeping Allowance:  $ 100/time
Commencing the third (3rd) trimester (28 weeks) of Pregnancy herein and continuing thereafter
for each week that the Surrogate is Pregnant through the date of the Birth of the Child, the
Surrogate shall be reimbursed monthly a non accountable housekeeping allowance of One
Hundred Dollars ($100.00) per calendar week for housekeeping allowance.
11. Insurance Company: $ Varies /monthly
Premiums to be paid by: Intended Parent(s)  Surrogate
You will be required to submit a copy of your policy for a review of coverage and benefits.
12. One Year Term Life Insurance: ($250,000 Benefit)
13. Surrogate Lost Wages:
Doc ID: 2ef384d6a5b7dd0125fbb1e8279ee34855431081
Intended Parents shall compensate Surrogate for net lost earnings after all deductions. Surrogate
must submit a disability claim for lost earnings in excess of seven consecutive days in order to
receive any reimbursement for lost wages. Proper documentation of lost earnings, in the form of
pay stubs or bank records, from the prior 8 weeks of employment are to be submitted along with
any request. If ineligible for State Disability Insurance, maximum reimbursed wages will be $1,000
per week. Eligible lost earnings are as follows:
a) Up to 5 days for IVF doctor visits prior to the confirmation of pregnancy if she is working full
time during normal business hours;
b) Restriction from work/bed rest as ordered by treating physician after a pregnancy is achieved;
c) Maternity leave up to 6 weeks after vaginal delivery or 8 weeks after C section delivery.
Note: Any updates or changes to employment must be provided immediately for verification or
approval. Please note that employment status is a major factor in selection for many Intended
Parents and a change in employment status may affect any potential or pending match.
Note: Surrogate’s embryo transfer fee is intended to reimburse her for any lost wages, and
miscellaneous expenses such as childcare or housekeeping as a result of bed rest due to the
embryo transfer.
Surrogate Currently Employed? YES NO 
Eligible for Disability Benefits? YES NO
Net Hourly Salary: $_________
Hours per pay period: _________
14. Spouse Lost Wages:
Intended Parents shall compensate Surrogate for her husband’s net lost earnings after all
deductions. Payable at the Spouse/Significant Other’s confirmable net rate of pay up to a
maximum of $1,500 total reimbursement of lost wages paid for the duration of the pregnancy for
your Spouse/Other to attend non routine, medical appointments, procedures and/or birth.
Documentation will be required.
Doc ID: 2ef384d6a5b7dd0125fbb1e8279ee34855431081
15. Physician Ordered (Bed Rest or Restricted Physical Activity):  
Housekeeping Expensesif OB/IVF physician confirmsin writing that Surrogate is unable to perform
normal housekeeping chores during the pregnancy. Actual Housekeeping Expenses shall be
reimbursed to Surrogate and shall not exceed $80 per week. This Housekeeping Expense shall be
paid in lieu of the Housekeeping Allowance referenced above in section 10.
Childcare Expenses if OB/IVF physician confirms in writing that Surrogate is unable to care for the
daily needs of her child(ren) during the pregnancy. Actual childcare expenses shall be reimbursed
to the Surrogate and shall not exceed $80 per day up to a maximum of 3 days per week.
The maximum time this benefit will extend is 6 weeks after a vaginal delivery, miscarriage or
abortion (after 12 weeks’ gestation), or 8 weeks after a C Section birth.
Note: Surrogate’s embryo transfer fee is intended to reimburse her for any lost wages, and
miscellaneous expensessuch as childcare or housekeeping because of bed rest due to the embryo
transfer.
16. Breast Milk Pumping:  $300
Per complete week of pumping, paid out monthly on the 1st of the month.
17. Travel:
Surrogate shall be reimbursed for actual Travel Expenses for all travel over 55 miles round trip, to
include: childcare; mileage; parking; toll fees; hotel; airfare; etc. Surrogate will be required to
provide receipts. The surrogate shall receive a daily food and beverage allowance of $100 for each
day she is away from home, or $175 per day if she brings a travel companion.
***The Surrogate must provide receipts no later than the 25th of the month to receive
reimbursement by the first of the following month. ***
***If any event listed above occurs AFTER the 25th of the calendar month, please allow up to a
week to process the payment from the escrow account. ***
***This compensation package isintended to disclose the amountsthe surrogate will be entitled
to receive throughout the surrogacy process, and for the surrogate to acknowledge that she
agreesto the above compensation. It is not legally binding. All payments will be made according`,

    `Main PregnancyCompensation $ 46,800.00 A singleton pregnancy payment is made at the first of the month following the first ultrasound confirming a fetal heartbeat. Compensation is paid over 10 installments of $ 4,680 per month. Monthly non-accountable allowance $300/Month (est. for 12 months) Includes: food, local travel, phone, internet, toll and parking expenses. Paid at signing of legal contracts $300/month estimated 12 (twelve) months Multiple Pregnancy Compensation $7,000 In the event the surrogate becomes pregnant with more than one fetus, an additional compensation of $7,000 will be paid per fetus. The multiples payment is made at the first of the month following the 20th gestational week of pregnancy. Compensation is paid in 5 installments. Injection Medication Start Fee $600 Surrogate will be entitled to a medication start fee of $600 upon the start of cycle medications excluding birth control pills and a mock cycle. Fee is paid within 10 days of the start of medication and is paid per cycle attempt. Maternity clothing allowance $800 Paid once at 15 weeks of pregnancy +$200 for multiples. Wellness Benefit Program $800 $600 Total amount paid during pregnancy for health and wellness extras to include specialty supplements/ prenatal massages. Housekeeping $400 Allowance starts at 28 weeks of pregnancy for housekeeping reimbursement. Contract Signing Bonus $500 Matching Bonus $500
Zoho Sign Document ID: 2D8B0AB1-AWJKS-SYVV6GGH0RY8343QRMJGOOV-UXOGGSGITFPVW
2 Embryo Transfer Fee $1000 Surrogate will receive a $1000 fee for a completed embryo transfer. This fee includes childcare and housekeeping expenses. Fee is paid within 10 days after the embryo transfer and is paid per cycle attempt. Lost wages and mileage reimbursement for the transfer are not included in the fee. Travel Reimbursement TBD If the surrogate travels over 25 miles or is required to board an aircraft for travel for any reason, the following will apply. ∙ Mileage is reimbursed starting at mile 26 round trip at $.58 per mile and surrogate must showmaps. ∙ Reasonable Hotel Reimbursement (if required for travel or physician) maximum is $250 per night. ∙ Ground Transportation (rental car or Uber or equivalent with a maximum of $75 per day which includes gasoline, parking, insurance and tolls.) Receipts required
Zoho Sign Document ID: 2D8B0AB1-AWJKS-SYVV6GGH0RY8343QRMJGOOV-UXOGGSGITFPVW
3 ∙ Non-Accountable Food Allowance of $50 per person per day for surrogate and one companion, when surrogate is required to be away from home 8 or more hours. Air travel and hotel stays will be booked and managed directly through Patriot Conceptions. Ground transportation will be paid by the surrogate and reimbursed receipts required. Evaluation/Canceled Cycle $500 In the event that the surrogate is required to do a mock cycle or the surrogate's embryo transfer is canceled after the start of estrogen or progesterone at no fault to the surrogate, she is entitled to $500. Invasive Procedure $500 to $7,000 The surrogate is paid the following for each procedure, and a physician's note may be required in order to be reimbursed for any other procedure not listed below. ∙ Fetal reduction/Termination/D&E or D&C up to 13 weeks $1,500 ∙ Fetal reduction/Termination/D&E or D&C after 13 weeks $2,500 ∙ Ectopic/Tubal Pregnancy Surgery $1,000 ∙ CVS/Amniocentesis Hysteroscopy Cervical Cerclage Uterine Biopsy $500 ∙ Loss of Ovary / Fallopian Tube (per) $2,500 ∙ Loss of Reproductive Organs (Half Hysterectomy) $3,500 ∙ Loss of Reproductive Organs (Full Hysterectomy) $ 7,000 ∙ C-Section Delivery $3,000 Bed Rest/Activity Restriction (Physician Order Required) $250/Week In the event that the surrogate is ordered to remain on bed rest or restricted activity, a non-accountable $250 per week fee will be paid to the surrogate to cover additional childcare, housekeeping, and miscellaneous
Zoho Sign Document ID: 2D8B0AB1-AWJKS-SYVV6GGH0RY8343QRMJGOOV-UXOGGSGITFPVW
4 expenses associated with bed rest. Surrogate must provide a physician's note stating she is to be on bed rest or restriction of duties and a start date. Breast Milk $300/Week If the surrogate is willing to pump her breast milk and the intending parent(s) chose to accept, the surrogate will be reimbursed $300 per week plus the cost of pumping/shipping supplies. Receipts are required for purchased pumping supplies and shipping expenses. Fee will be paid with surrogate's monthly expense reimbursement. Life Insurance TBD Surrogate will be provided with a $250,000, 18-month term life insurance policy after confirmation of pregnancy by heartbeat ultrasound. The intending parent(s) will have $100,000 of coverage on the same term life policy. Health Insurance TBD Surrogate will be enrolled into a plan to cover the surrogacy pregnancy if they do not have a policy that covers surrogacy with the assistance of Patriot conceptions and a licensed insurance broker. The intending parent(s) are responsible for all costs related to the policy including but not limited to premiums, co-pays, co-insurance, shared costs, deductibles, out-of-pocket expenses and prescriptions. If the surrogate has insurance that covers surrogacy, then she will be reimbursed the cost of the monthly premiums starting at the 1st of the month following the signing of contracts. The insurance will stay in effect for 3 months after the delivery or 6 months in the event of complications related to the pregnancy or delivery. Infectious disease (Your surrogate will be compensated an additional $5,000.00 in the event the intended parents are carriers of any infectious disease. All parties will be appropriately consulted by medical professionals of the risks associated) Lost Wages (Net Hourly Rate) TBD If the surrogate is employed at the time of the matching with the intending parent(s), the surrogate is eligible for lost wages for actual time off to attend IVF and specialty appointments only after her initial medical clearance appointment by the IVF physician. The surrogate is not paid lost wages for routine OB appointments. If the surrogate is ordered to no longer work or be placed on bed rest/restricted activity, she is entitled to lost
Zoho Sign Document ID: 2D8B0AB1-AWJKS-SYVV6GGH0RY8343QRMJGOOV-UXOGGSGITFPVW
5 wages. Lost wages are paid for 4 weeks post vaginal delivery and 6 weeks post cesarean delivery. The surrogate must file for state disability and the intending parent(s) are responsible for the weekly net wage after state disability. In addition to any state disability grace period. A current paycheck stub will be required at the time of legal contracts. In the event of an employment change paid at a higher rate, no changes can be made. The surrogate's spouse or companion will receive a flat rate of $500 per week. If a surrogate is unemployed, lost wages will not apply for her only.`
];

const test=async ()=>{
    const eb=await getEmbedding(prompt6);

    const speb=await Promise.all(sample2.map(async (s)=>{
        return getEmbedding(s);
    }));

    const r=speb.map((s)=>vectorSimilarity(eb.embedding,s.embedding));
    console.log(r);
    console.log(r[0]-r[1]);
}


const getSBPAverage=async ()=>{

    // texts.splice(4,1);
    const vectors=await Promise.all(texts.map((s)=>getEmbedding(s).then((v)=>v.embedding)));
    // let r=[];
    // for (let i = 0; i < vectors.length; i++) {
    //     let others=vectors.slice(0, i).concat(vectors.slice(i+1));
    //     r.push(vectorSimilarity(vectors[i],getAverage(others)));
    // }

    // console.log(vectorSimilarity((await getEmbedding(prompt5)).embedding,getAverage(vectors)));
    // console.log(vectorSimilarity((await getEmbedding(prompt6)).embedding,getAverage(vectors)));
    // console.log(vectorSimilarity((await getEmbedding(prompt7)).embedding,getAverage(vectors)));
    // console.log(vectorSimilarity((await getEmbedding(prompt8)).embedding,getAverage(vectors)));
    // console.log(vectorSimilarity((await getEmbedding(prompt5)).embedding,getAverage(vectors)));
    // let r = getAverage(vectors);
    // console.log(r);
    fs.writeFileSync('vectors.json',JSON.stringify(getAverage(vectors)));
    // return r;
}
const getAverage=(vectors)=>{
    const sum=vectors.reduce((a,b)=>a.map((v,i)=>v+b[i]),new Array(vectors[0].length).fill(0));
    return sum.map((v)=>v/vectors.length);
}

getSBPAverage();

















