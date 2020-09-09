import React from 'react';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import { useIntl } from 'react-intl';

const styles = () =>
	({
		titleShareScreen : window.style.titleShareScreen
	});

const ShareScreenTitle = (props) =>
{
	const {
		isMe,
		display,
		displayName,
		classes
	} = props;

	const intl = useIntl();

	const meIsMe = typeof isMe != 'undefined' ? isMe : false;

	const arrayDisplayName = displayName ? displayName.split(' ') : [];
	const shortDisplayName = arrayDisplayName.length > 0 ? arrayDisplayName[0] : null;

	const meDisplayName = meIsMe ? intl.formatMessage({
		id             : 'room.you',
		defaultMessage : 'You'
	}) : shortDisplayName;

	const message = intl.formatMessage({
		id             : 'room.presentingMessage',
		defaultMessage : `${isMe ? ' are' : ' is' } is presenting`
	});

	return (
		<React.Fragment>
			{display &&
				<p className={
					classnames(
						classes.titleShareScreen
					)}
				>
					<span>{meDisplayName} {message}</span>
				</p>
			}
		</React.Fragment>
	);
};

ShareScreenTitle.propTypes =
	{
		isMe        : PropTypes.bool.isRequired,
		display     : PropTypes.bool.isRequired,
		displayName : PropTypes.string.isRequired,
		classes   		: PropTypes.object.isRequired
	};

export default withStyles(styles, { withTheme: true })(ShareScreenTitle);
