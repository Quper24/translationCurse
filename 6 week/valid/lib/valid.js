'use strict';

class Validator {
	constructor({
					selector,
					pattern = {},
					method
				}) {
		this.form = document.querySelector(selector);
		this.pattern = pattern;
		this.method = method;
		this.elementsForm = [...this.form.elements].filter(item => item.tagName.toLowerCase() !== 'button' && item.type !== 'button');
		this.error = new Set();
	}

	init() {
		this.setPattern();
		this.elementsForm.forEach(item => item.addEventListener('change', this.checkIt.bind(this)));
		this.form.addEventListener('submit', e => {
			this.elementsForm.forEach(elem => this.checkIt({
				target: elem
			}));
			if (this.error.size) {
				e.preventDefault();
			}
		});
	}

	isValid(elem) {
		const validatorMethod = {
			notEmpty(elem) {
				return elem.value.trim() !== '';

			},
			pattern(elem, pattern) {
				return pattern.test(elem.value);
			}
		};

		if (this.method) {
			const method = this.method[elem.id];

			if (method) {
				return method.every(item => validatorMethod[item[0]](elem, this.pattern[item[1]]));
			}
		}

		return true;
	}

	checkIt(event) {
		const target = event.target;

		if (this.isValid(target)) {
			this.showSuccess(target);
			this.error.delete(target);
		} else {
			this.showError(target);
			this.error.add(target);
		}
	}

	showError(elem) {
		elem.classList.add('error');
		elem.classList.remove('success');


		if (elem.nextElementSibling &&
			elem.nextElementSibling.classList.contains('validator-error')) {
			return;
		}

		const errorDiv = document.createElement('div');
		errorDiv.textContent = 'Ошибка!';
		errorDiv.classList.add('validator-error');
		elem.insertAdjacentElement('afterend', errorDiv);
	}

	showSuccess(elem) {
		elem.classList.add('success');
		elem.classList.remove('error');

		if (elem.nextElementSibling &&
			elem.nextElementSibling.classList.contains('validator-error')) {
			elem.nextElementSibling.remove();
		}
	}

	setPattern() {
		this.pattern.phone = this.pattern.phone ? this.pattern.phone : /^\+?[78]([-()]*\d){10}$/;
		this.pattern.email = this.pattern.email ? this.pattern.email : /^[\w/.]+@\w+\.\w{2,}$/;
		this.pattern.rustext = this.pattern.rustext ? this.pattern.rustext : /^[А-яЁё\s]+$/i;
		this.pattern.entext = this.pattern.entext ? this.pattern.entext : /^\w+$\w+\s?/i;
		this.pattern.number = this.pattern.number ? this.pattern.number : /^\d+$/i;
	}
}
