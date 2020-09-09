import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import PropTypes from 'prop-types';
import TopBar from '../Controls/TopBar';
import CookieInfo from './CookieInfo';
import { connect } from 'react-redux';
import { withRoomContext } from '../../RoomContext';

const styles = (theme) =>
	({
		root :
		{
			backgroundColor  		: '#ffffff',
			position           : 'fixed',
			display            : 'flex',
			width              : '100%',
			height             : '100%',
			backgroundPosition : 'center',
			backgroundSize     : 'cover',
			backgroundRepeat   : 'no-repeat'
		},
		content : {
			position                       : 'fixed',
			paddingLeft                    : '50px',
			paddingRight                   : '50px',
			height                         : 'calc(100% - 60px)',
			minHeight                      : 'calc(100% - 60px)',
			width                          : '100vw',
			top                           	: '60px',
			overflowY                      : 'auto',
			fontSize                       : '1rem',
			animation                      : '.5s ease-in fadeIn 0s forwards',
			[theme.breakpoints.down('xs')] :
				{
					paddingLeft		: '10px',
					paddingRight	: '10px'
				}
		},
	});

const BaseTemplate = (props) =>
{
	const {
		classes,
		content
	} = props;

	return (
		<div
			className={classes.root}
		>
			<TopBar
				isHome={false}
			/>
			<div className={classes.content}>
				{content}
			</div>
			<CookieInfo/>
		</div>
	);
};

BaseTemplate.propTypes = {
	content : PropTypes.object.isRequired,
	classes : PropTypes.object.isRequired
};

export default withRoomContext(connect()(
	withStyles(styles)(BaseTemplate))
);