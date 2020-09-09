class MeetingsManage
{
	constructor()
	{
		this.RECENT_KEY = 'recent_meetings';
		this.FAVORITE_KEY = 'favorite_meetings';
	}

	getFavoriteMeetings()
	{
		return this.getMeetings(this.FAVORITE_KEY);
	}

	getRecentMeetings()
	{
		return this.getMeetings(this.RECENT_KEY);
	}

	getMeet(meet, from=this.RECENT_KEY)
	{
		let _meet = null;

		this.getMeetings(from).forEach((m) =>
		{
			if (m.name === meet) _meet = m;
		});

		return _meet;
	}

	currentMeetDescription()
	{
		const m = this.getMeet(window.currentMeet);

		if (typeof m != 'undefined' && m != null)
		{
			return m.description;
		}
		else
		{
			return null;
		}
	}

	updateMeet(meet, to=this.RECENT_KEY)
	{
		return new Promise((resolve) =>
		{
			let exist = false;

			const meetings = this.getMeetings(to);

			meetings.forEach((meeting, index) =>
			{
				if (meeting.name === meet.name)
				{
					exist = true;
					meetings.splice(index, 1);
					meetings.unshift(meet);
				}
			});

			if (exist === false)
			{
				meetings.unshift(meet);
			}

			if (typeof(Storage) !== 'undefined')
			{
				localStorage.setItem(to, JSON.stringify(meetings));
			}

			resolve();
		});
	}

	deleteMeet(meet, from=this.FAVORITE_KEY)
	{
		return new Promise((resolve) =>
		{
			const meetings = this.getMeetings(from);

			meetings.forEach((meeting, index) =>
			{
				if (meeting.name === meet)
				{
					meetings.splice(index, 1);
				}
			});

			if (typeof(Storage) !== 'undefined')
			{
				localStorage.setItem(from, meetings.length === 0 ? [] : JSON.stringify(meetings));
			}

			resolve();
		});
	}

	setToFavorite(meet)
	{
		return new Promise((resolve) =>
		{
			const existentMeet = this.getMeet(meet);

			if (this.isCorrectMeet(existentMeet))
			{
				this.updateMeet(existentMeet, this.FAVORITE_KEY).then(() =>
				{
					return resolve();
				});
			}

			resolve();
		});
	}

	getMeetings(from=this.RECENT_KEY)
	{
	    let data = null;

		if (typeof(Storage) !== 'undefined')
		{
			data = localStorage.getItem(from);
		}

		data = this.tryParseJSON(data) ? JSON.parse(data) : [];

		return this.normalizeData(data);
	}

	normalizeData(data)
	{
		try
		{
			data.map((item, key) =>
			{
				if (typeof item == 'undefined' || item == null || item === 'null')
				{
					data.splice(key, 1);
				}
				if (!this.isCorrectMeet(item))
				{
					data.splice(key, 1);
				}
			});
		}
		catch (e)
		{
			return [];
		}

		return data;
	}

	tryParseJSON(jsonString)
	{
		try
		{
			const o = JSON.parse(jsonString);

			// Handle non-exception-throwing cases:
			// Neither JSON.parse(false) or JSON.parse(1234) throw errors, hence the type-checking,
			// but... JSON.parse(null) returns null, and typeof null === "object",
			// so we must check for that, too. Thankfully, null is falsey, so this suffices:
			return o && typeof o === 'object';
		}
		catch (e) { }

		return false;
	}

	isCorrectMeet(meet)
	{
		if (typeof meet == 'undefined' || meet == null || meet === 'null')
		{
			return false;
		}

		return typeof meet == 'object' ? meet.hasOwnProperty('name') && meet.hasOwnProperty('description') && meet.hasOwnProperty('joined') : false;
	}

	paginate = (arr, size) =>
	{
		return arr.reduce((acc, val, i) =>
		{
			const idx = Math.floor(i / size);

			const page = acc[idx] || (acc[idx] = []);

			page.push(val);

			return acc;
		}, []);
	};
}