class Avatar
{
	constructor()
	{
		this.avatarIdentifier = '-avatar';
		this.avatarMicBorder = '-border';
		this.avatarMicIdentifier = '-mic';
		this.avatarBackgroundColor = 'var(--avatar-background-color)';
		this.avatarMeBackgroundColor = 'var(--avatar-me-background-color)';
		this.volumeBorderColor = 'RGB(93, 109, 126)';
		this.volumeBackgroundColor = 'RGB(52, 73, 94)';
		this.baseId = {
			default : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx',
			short   : 'xx-xxxx'
		};
		this.volumeStyle = {
			position           : 'absolute',
			float              : 'left',
			top                : '50%',
			left               : '50%',
			transform          : 'translate(-50%, -50%)',
			color              : 'rgba(198,197,197,0.5)',
			padding           	: '5% !important',
			backgroundColor    : this.avatarBackgroundColor,
			borderRadius      	: '50%',
			transition         : 'opacity 0.1s ease-in-out',
			textAlign        		: 'center',
			transitionProperty : 'height background-color',
			transitionDuration : '0.25s',
			opacity         			: 0.7
		};
		this.avatarStyle = {
			position     : 'absolute',
			float        : 'left',
			top          : '50%',
			left         : '50%',
			transform    : 'translate(-50%, -50%)',
			color        : 'rgba(198,197,197,0.5)',
			border       : '2px solid transparent',
			padding     	: '4% !important',
			borderRadius	: '50%',
			transition   : 'opacity 0.1s ease-in-out',
			opacity      : 0.9,
			textAlign  		: 'center',
			'&.hover'    :
				{
					opacity : 0.7
				},
			'&.isMe' :
				{
					backgroundColor : this.avatarMeBackgroundColor
				},
			'&.isPeer' :
				{
					backgroundColor : this.avatarBackgroundColor
				}
		};
		this.containerStyle = {
			flex               : '0 0 auto',
			position          	: 'absolute',
			borderRadius      	: '5px',
			backgroundPosition : 'bottom',
			backgroundSize     : 'auto 85%',
			backgroundRepeat   : 'no-repeat',
			height           		: '100% !important',
			width            		: '100% !important',
			zIndex             : 6,
			transition         : 'opacity 0.1s ease-in-out',
			padding           	: '5% !important'
		};
	}

	identifier(baseString=this.baseId.default)
	{
		let dt = new Date().getTime();

		return `js${baseString.replace(/[xy]/g, function(c)
		{
			const r = (dt + Math.random() * 16) % 16 | 0;

			dt = Math.floor(dt / 16);

			return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
		})}`;
	}

	shortidentifier()
	{
		return this.identifier(this.baseId.short);
	}

	idBasedOnName(name)
	{
		if (typeof name != 'undefined' && name != null && name !== 'null')
		{
			return name.replace(/\s/g, '_') + this.shortidentifier();
		}
	}

	initials(name)
	{
		if (typeof name != 'undefined' && name != null)
		{
			const initials = name.match(/\b\w/g) || [];

			const i = ((initials.shift() || '') + (initials.pop() || '')).toUpperCase();

			return i.length === 1 ? name.substring(0, 1).toUpperCase() : i;
		}
		else
		{
			return 'NA';
		}
	}

	getData(id, name, isMe, identifier)
	{
		return {
			id         : id,
			name       : name,
			isMe       : isMe,
			identifier : identifier
		};
	}

	setData(key, id, name, isMe)
	{
		window[key] = this.getData(id, name, isMe, key);

		/* this.resize(key);*/
	}

	/* getData(id, name, isMe, parent)
	{
		return {
			id     : id,
			name   : name,
			isMe   : isMe,
			parent : parent
		};
	}

	setData(id, name, isMe, parent)
	{
		window[id] = this.getData(id, name, isMe, parent);

		this.resize(id + parent);
	}*/
}