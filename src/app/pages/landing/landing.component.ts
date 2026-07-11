import { Component, computed, inject } from '@angular/core';
import { TranslateDirective, TranslateService } from '@wawjs/ngx-translate';
import { companyEmailHref, companyPhoneHref } from '../../feature/company/company.data';
import { CompanyService } from '../../feature/company/company.service';

interface LandingFeature {
	icon: string;
	title: string;
	description: string;
}

interface LandingLandmark {
	icon: string;
	title: string;
	distance: string;
}

interface LandingRoom {
	icon: string;
	title: string;
	size: string;
	capacity: string;
	view: string;
	amenities: string[];
	price: string;
	badge?: string;
}

interface LandingSaunaDetail {
	icon: string;
	label: string;
}

interface LandingStep {
	number: string;
	title: string;
	description: string;
}

@Component({
	imports: [TranslateDirective],
	templateUrl: './landing.component.html',
	styleUrl: './landing.component.scss',
})
export class LandingComponent {
	private readonly _translateService = inject(TranslateService);

	protected readonly company = inject(CompanyService).company;
	protected readonly companyDescription = computed(() =>
		this._translateService.translate(this.company().description)(),
	);

	protected readonly companyPhoneHref = companyPhoneHref;
	protected readonly companyEmailHref = companyEmailHref;

	protected readonly landmarks: LandingLandmark[] = [
		{
			icon: 'castle',
			title: 'Стара фортеця та вежа Стефана Баторія',
			distance: '5 хв пішки',
		},
		{
			icon: 'storefront',
			title: 'Ратуша та Вірменський ринок',
			distance: '7 хв пішки',
		},
		{
			icon: 'directions_walk',
			title: 'Турецький міст над каньйоном Смотрича',
			distance: '10 хв пішки',
		},
		{
			icon: 'directions_car',
			title: "Каньйон Дністра та село Бакота",
			distance: '40 хв на авто — популярна поїздка на день',
		},
	];

	protected readonly features: LandingFeature[] = [
		{
			icon: 'favorite',
			title: 'Особиста зустріч',
			description:
				'Господар зустрічає особисто, розповідає про місто та підкаже маршрути — без стійки реєстрації та черг.',
		},
		{
			icon: 'payments',
			title: 'Чесна ціна за ніч',
			description: "Один номер — одна прозора ціна: без прихованих доплат за рушники, воду чи Wi-Fi.",
		},
		{
			icon: 'location_on',
			title: 'На території Старого міста',
			description: 'Будинок стоїть на пів-острові над каньйоном Смотрича — головні пам\'ятки в кількох хвилинах пішки.',
		},
		{
			icon: 'hot_tub',
			title: 'Виїзна сауна на Дністрі',
			description: 'Для гостей, що хочуть більшого — організовуємо виїзд до сауни на березі Дністра.',
		},
	];

	protected readonly rooms: LandingRoom[] = [
		{
			icon: 'bed',
			title: 'Класичний номер',
			size: '18 м²',
			capacity: '2 гості',
			view: 'вид у затишний двір',
			amenities: ['Двоспальне ліжко', 'Власна ванна кімната', 'Wi-Fi'],
			price: '9001 грн / ніч',
			badge: 'Найпопулярніший вибір',
		},
		{
			icon: 'cottage',
			title: 'Мансардний номер з видом на фортецю',
			size: '22 м²',
			capacity: '2 гості',
			view: 'вид на Стару фортецю',
			amenities: ['Похила мансардна стеля', 'Крісло біля вікна', 'Власна ванна кімната'],
			price: '10 800 грн / ніч',
		},
		{
			icon: 'groups',
			title: 'Сімейний номер',
			size: '32 м²',
			capacity: 'до 4 гостей',
			view: 'вид на старе місто',
			amenities: ['Два спальних місця', 'Кухонний куточок', 'Тераса'],
			price: '12 600 грн / ніч',
		},
	];

	protected readonly saunaDetails: LandingSaunaDetail[] = [
		{ icon: 'schedule', label: 'Сеанс триває 2 години' },
		{ icon: 'groups', label: 'До 6 осіб у групі' },
		{ icon: 'outdoor_grill', label: 'Мангал за бажанням' },
		{ icon: 'event_available', label: 'Бронювання заздалегідь' },
	];

	protected readonly bookingSteps: LandingStep[] = [
		{
			number: '1',
			title: 'Напишіть нам',
			description: 'Зателефонуйте або надішліть повідомлення з бажаними датами заїзду.',
		},
		{
			number: '2',
			title: 'Оберіть номер',
			description: 'Підкажемо вільний номер під ваш бюджет та кількість гостей.',
		},
		{
			number: '3',
			title: 'Заселяйтесь',
			description: "Заїзд з 14:00, виїзд до 11:00 — зустрінемо особисто та передамо ключі.",
		},
	];
}
